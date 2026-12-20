package main

import (
	"bufio"
	"bytes"
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"os/signal"
	"path/filepath"
	"regexp"
	"strings"
	"syscall"
	"time"
)

const maxBatchBytes = 180 * 1024
const maxLineBytes = 32 * 1024
const maxMessageBytes = 12 * 1024

type config struct {
	endpoint, accessKey, collectorID, pattern, statePath string
	tags                                                 map[string]string
}

type logRecord struct {
	Timestamp int64             `json:"timestamp"`
	Level     string            `json:"level"`
	Logger    string            `json:"logger"`
	Thread    string            `json:"thread"`
	Message   string            `json:"message"`
	MDC       map[string]string `json:"mdc"`
	Tags      map[string]string `json:"tags"`
}

type batch struct {
	ID      string      `json:"id"`
	SentAt  int64       `json:"sent_at"`
	Records []logRecord `json:"records"`
}

type state struct {
	Offsets map[string]int64 `json:"offsets"`
	Pending *batch           `json:"pending,omitempty"`
}

type deliveryError struct{ status int }

func (err deliveryError) Error() string {
	return fmt.Sprintf("Trace Engine returned HTTP %d", err.status)
}

func readConfig() (config, error) {
	cfg := config{
		endpoint:    os.Getenv("TRACE_INGEST_URL"),
		collectorID: os.Getenv("TRACE_COLLECTOR_ID"),
		pattern:     envOr("TRACE_LOG_GLOB", "/logs/*.log"),
		statePath:   filepath.Join(envOr("TRACE_STATE_DIR", "/state"), "checkpoint.json"),
		tags: map[string]string{
			"service":    os.Getenv("TRACE_SERVICE_NAME"),
			"project_id": os.Getenv("TRACE_PROJECT_ID"),
			"env":        os.Getenv("TRACE_ENVIRONMENT"),
			"release_id": os.Getenv("TRACE_RELEASE_ID"),
		},
	}
	u, err := url.Parse(cfg.endpoint)
	if err != nil || u.Host == "" || u.User != nil || u.RawQuery != "" || u.Fragment != "" ||
		(u.Scheme != "https" && (u.Scheme != "http" || os.Getenv("TRACE_ALLOW_HTTP") != "1")) {
		return config{}, errors.New("TRACE_INGEST_URL must be an HTTPS endpoint; TRACE_ALLOW_HTTP=1 enables local HTTP")
	}
	secret, err := os.ReadFile(envOr("TRACE_ACCESS_KEY_FILE", "/run/secrets/trace_access_key"))
	if err != nil {
		return config{}, fmt.Errorf("read access-key file: %w", err)
	}
	cfg.accessKey = strings.TrimSpace(string(secret))
	if cfg.accessKey == "" || cfg.collectorID == "" || len(cfg.collectorID) > 128 {
		return config{}, errors.New("a nonempty access key and TRACE_COLLECTOR_ID (at most 128 characters) are required")
	}
	for key, value := range cfg.tags {
		if strings.TrimSpace(value) == "" || len(value) > 256 {
			return config{}, fmt.Errorf("set an identity value of at most 256 bytes for %s", key)
		}
	}
	if _, err := filepath.Match(cfg.pattern, ""); err != nil {
		return config{}, fmt.Errorf("invalid TRACE_LOG_GLOB: %w", err)
	}
	return cfg, nil
}

func envOr(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}

var hexadecimal = regexp.MustCompile(`^[0-9a-f]+$`)

func validID(id string, length int) bool {
	return len(id) == length && hexadecimal.MatchString(id) && strings.Trim(id, "0") != ""
}

func parseLine(line []byte, tags map[string]string) (logRecord, bool) {
	fields := strings.SplitN(strings.TrimRight(string(line), "\r\n"), "\t", 8)
	if len(fields) != 8 || fields[0] != "TRACELOG" {
		return logRecord{}, false
	}
	timestamp, err := time.Parse(time.RFC3339Nano, fields[1])
	if err != nil || timestamp.UnixMilli() <= 0 {
		return logRecord{}, false
	}
	mdc := make(map[string]string)
	if validID(fields[3], 32) {
		mdc["trace_id"] = fields[3]
		if validID(fields[4], 16) {
			mdc["span_id"] = fields[4]
		}
	}
	message := fields[7]
	if len(message) > maxMessageBytes {
		message = strings.ToValidUTF8(message[:maxMessageBytes], "�") + " [truncated]"
	}
	return logRecord{
		Timestamp: timestamp.UnixMilli(), Level: fields[2], Logger: fields[5],
		Thread: fields[6], Message: message, MDC: mdc, Tags: tags,
	}, true
}

// An incomplete final line remains unread. A complete, oversized line is skipped
// after it is drained, without allocating memory proportional to its size.
func nextLine(reader *bufio.Reader) (line []byte, read int64, err error) {
	part, err := reader.ReadSlice('\n')
	read = int64(len(part))
	if !errors.Is(err, bufio.ErrBufferFull) {
		return part, read, err
	}
	for errors.Is(err, bufio.ErrBufferFull) {
		part, err = reader.ReadSlice('\n')
		read += int64(len(part))
	}
	return nil, read, err
}

func readNew(cfg config, current *state) (bool, error) {
	files, err := filepath.Glob(cfg.pattern)
	if err != nil {
		return false, err
	}

	for _, path := range files {
		info, err := os.Lstat(path)
		if errors.Is(err, os.ErrNotExist) || (err == nil && !info.Mode().IsRegular()) {
			continue
		}
		if err != nil {
			return false, err
		}
		fd, err := syscall.Open(path, syscall.O_RDONLY|syscall.O_NOFOLLOW|syscall.O_CLOEXEC|syscall.O_NONBLOCK, 0)
		if errors.Is(err, os.ErrNotExist) || errors.Is(err, syscall.ELOOP) {
			continue
		}
		if err != nil {
			return false, err
		}
		file := os.NewFile(uintptr(fd), path)
		changed, err := scan(file, cfg.tags, current)
		file.Close()
		if changed || err != nil {
			return changed, err
		}
	}
	return false, nil
}

func scan(file *os.File, tags map[string]string, current *state) (bool, error) {
	info, err := file.Stat()
	if err != nil {
		return false, err
	}
	stat, ok := info.Sys().(*syscall.Stat_t)
	if !ok || !info.Mode().IsRegular() {
		return false, errors.New("log input is not a regular local file")
	}
	key := fmt.Sprintf("%d:%d", stat.Dev, stat.Ino)
	previous := current.Offsets[key]
	offset := previous
	if info.Size() < offset {
		offset = 0
	}
	if _, err := file.Seek(offset, io.SeekStart); err != nil {
		return false, err
	}

	reader := bufio.NewReaderSize(file, maxLineBytes)
	records := make([]logRecord, 0, 100)
	size := 0
	for lines := 0; lines < 256 && len(records) < 100; lines++ {
		line, width, err := nextLine(reader)
		if errors.Is(err, io.EOF) {
			break
		}
		if err != nil {
			return false, err
		}
		record, ok := parseLine(line, tags)
		if ok {
			encoded, err := json.Marshal(record)
			if err != nil {
				return false, err
			}
			if len(encoded)+1 > maxBatchBytes {
				offset += width
				continue
			}
			if size+len(encoded)+1 > maxBatchBytes {
				// Leave this record for the next committed batch.
				break
			}
			size += len(encoded) + 1
			records = append(records, record)
		}
		offset += width
	}

	if offset == previous && len(records) == 0 {
		return false, nil
	}
	if len(records) > 0 {
		var id [16]byte
		if _, err := rand.Read(id[:]); err != nil {
			return false, err
		}
		current.Pending = &batch{ID: hex.EncodeToString(id[:]), SentAt: time.Now().UnixMilli(), Records: records}
	}
	current.Offsets[key] = offset
	return true, nil
}

func loadState(path string) (*state, error) {
	current := &state{Offsets: make(map[string]int64)}
	encoded, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		return current, nil
	}
	if err != nil {
		return nil, err
	}
	if err := json.Unmarshal(encoded, current); err != nil {
		return nil, fmt.Errorf("invalid checkpoint, preserve it for recovery: %w", err)
	}
	if current.Offsets == nil {
		return nil, errors.New("invalid checkpoint offsets")
	}
	return current, nil
}

func saveState(path string, current *state) error {
	dir := filepath.Dir(path)
	file, err := os.CreateTemp(dir, ".checkpoint-")
	if err != nil {
		return err
	}
	defer os.Remove(file.Name())
	defer file.Close()
	if err := json.NewEncoder(file).Encode(current); err != nil {
		return err
	}
	if err := file.Sync(); err != nil {
		return err
	}
	if err := file.Close(); err != nil {
		return err
	}
	if err := os.Rename(file.Name(), path); err != nil {
		return err
	}
	parent, err := os.Open(dir)
	if err != nil {
		return err
	}
	defer parent.Close()
	return parent.Sync()
}

func deliver(ctx context.Context, client *http.Client, cfg config, pending *batch) error {
	payload := struct {
		AccessKey   string      `json:"access_key"`
		CollectorID string      `json:"collector_id"`
		BatchID     string      `json:"batch_id"`
		SentAt      int64       `json:"sent_at"`
		Records     []logRecord `json:"records"`
	}{cfg.accessKey, cfg.collectorID, pending.ID, pending.SentAt, pending.Records}
	encoded, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	request, err := http.NewRequestWithContext(ctx, http.MethodPost, cfg.endpoint, bytes.NewReader(encoded))
	if err != nil {
		return err
	}
	request.Header.Set("Content-Type", "application/json")
	response, err := client.Do(request)
	if err != nil {
		return errors.New("Trace Engine request failed")
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		return deliveryError{response.StatusCode}
	}
	var ack struct {
		Accepted int    `json:"accepted"`
		BatchID  string `json:"batch_id"`
	}
	if err := json.NewDecoder(io.LimitReader(response.Body, 4096)).Decode(&ack); err != nil {
		return errors.New("invalid Trace Engine acknowledgment")
	}
	if ack.BatchID != pending.ID || ack.Accepted != len(pending.Records) {
		return errors.New("Trace Engine acknowledged a different batch or count")
	}
	return nil
}

func run(ctx context.Context, cfg config) error {
	if err := os.MkdirAll(filepath.Dir(cfg.statePath), 0700); err != nil {
		return err
	}
	lock, err := os.OpenFile(filepath.Join(filepath.Dir(cfg.statePath), "collector.lock"), os.O_CREATE|os.O_RDWR, 0600)
	if err != nil {
		return err
	}
	defer lock.Close()
	if err := syscall.Flock(int(lock.Fd()), syscall.LOCK_EX|syscall.LOCK_NB); err != nil {
		return fmt.Errorf("collector state is already in use: %w", err)
	}
	current, err := loadState(cfg.statePath)
	if err != nil {
		return err
	}
	client := &http.Client{Timeout: 10 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error {
		return http.ErrUseLastResponse
	}}
	delay := time.Second
	for ctx.Err() == nil {
		if current.Pending == nil {
			changed, err := readNew(cfg, current)
			if err != nil {
				return err
			}
			if changed {
				if err := saveState(cfg.statePath, current); err != nil {
					return err
				}
			}
		}
		if current.Pending == nil {
			wait(ctx, 500*time.Millisecond)
			continue
		}

		if err := deliver(ctx, client, cfg, current.Pending); err != nil {
			var failure deliveryError
			if errors.As(err, &failure) && failure.status < 500 &&
				failure.status != http.StatusTooManyRequests && failure.status != http.StatusRequestTimeout {
				return err
			}
			if ctx.Err() == nil {
				log.Printf("batch=%s retained: %v", current.Pending.ID, err)
				wait(ctx, delay)
				delay = min(2*delay, 30*time.Second)
			}
			continue
		}
		log.Printf("batch=%s committed=%d", current.Pending.ID, len(current.Pending.Records))
		current.Pending = nil
		if err := saveState(cfg.statePath, current); err != nil {
			return err
		}
		delay = time.Second
	}
	return nil
}

func wait(ctx context.Context, duration time.Duration) {
	timer := time.NewTimer(duration)
	defer timer.Stop()
	select {
	case <-ctx.Done():
	case <-timer.C:
	}
}

func main() {
	if len(os.Args) == 2 && os.Args[1] == "export-java-agent" {
		file, err := os.Open("/opt/otel/opentelemetry-javaagent.jar")
		if err != nil {
			log.Fatal(err)
		}
		defer file.Close()
		if _, err := io.Copy(os.Stdout, file); err != nil {
			log.Fatal(err)
		}
		return
	}
	if len(os.Args) != 1 {
		log.Fatal("usage: trace-collector [export-java-agent]")
	}
	cfg, err := readConfig()
	if err != nil {
		log.Fatal(err)
	}
	ctx, cancel := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer cancel()
	if err := run(ctx, cfg); err != nil {
		log.Fatal(err)
	}
}
