#!/bin/sh
set -eu

if [ "$#" -ne 1 ]; then
  printf 'Usage: %s /absolute/artifacts-directory\n' "$0" >&2
  exit 2
fi
case "$1" in /*) artifacts=$1 ;; *) exit 2 ;; esac
cd "$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)"
umask 022
mkdir -p "$artifacts"
archive="$artifacts/opentelemetry-javaagent.jar"
expected=da44154cea128257779c8a782b9651fd7c0c6aa177cd3810f9a867ac8509555d
if [ ! -s "$archive" ]; then
  staged=$(mktemp "$artifacts/.javaagent.XXXXXX")
  trap 'rm -f "$staged"' EXIT HUP INT TERM
  curl -fLsS --retry 2 --max-time 120 \
    https://repo.maven.apache.org/maven2/io/opentelemetry/javaagent/opentelemetry-javaagent/2.34.0/opentelemetry-javaagent-2.34.0.jar \
    -o "$staged"
  printf '%s  %s\n' "$expected" "$staged" | shasum -a 256 -c -
  chmod 0444 "$staged"
  mv "$staged" "$archive"
  trap - EXIT HUP INT TERM
fi
printf '%s  %s\n' "$expected" "$archive" | shasum -a 256 -c -
for arch in amd64 arm64; do
  mkdir -p "$artifacts/linux/$arch"
  CGO_ENABLED=0 GOOS=linux GOARCH="$arch" go build -trimpath -ldflags='-s -w' \
    -o "$artifacts/linux/$arch/trace-collector" .
done
