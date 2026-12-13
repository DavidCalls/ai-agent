package com.kaizhang.pay.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import com.kaizhang.pay.http.Json;

/**
 * 落盘的订单存储（生产用这个）。
 *
 * <p>一个 JSON Lines 文件，一行一笔订单。订单量不大，整体重写即可（先写临时文件再原子替换，
 * 避免写一半断电把文件写坏）。
 *
 * <p>并发写用一把锁串行化——支付回调是并发进来的，落盘顺序不能乱。
 */
public class FileOrderStore implements OrderStore {

    private final Path file;
    private final Map<String, OrderRecord> byOrderId = new ConcurrentHashMap<>();
    private final Object writeLock = new Object();

    public FileOrderStore(String dir) throws IOException {
        Path d = Path.of(dir);
        Files.createDirectories(d);
        this.file = d.resolve("orders.jsonl");
        load();
    }

    @Override
    public OrderRecord find(String orderId) {
        return orderId == null ? null : byOrderId.get(orderId);
    }

    @Override
    public void save(OrderRecord record) {
        byOrderId.put(record.getOrderId(), record);
        flush();
    }

    @Override
    public java.util.Collection<OrderRecord> all() {
        return List.copyOf(byOrderId.values());
    }

    /** 把内存里的订单整体写回文件。 */
    private void flush() {
        synchronized (writeLock) {
            try {
                StringBuilder sb = new StringBuilder();
                for (OrderRecord r : byOrderId.values()) {
                    sb.append(Json.write(r.toMap())).append('\n');
                }
                Path tmp = file.resolveSibling(file.getFileName() + ".tmp");
                Files.writeString(tmp, sb.toString(), StandardCharsets.UTF_8);
                Files.move(tmp, file, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
            } catch (IOException e) {
                System.out.println("[开张收款] 订单落盘失败：" + e);
            }
        }
    }

    /** 启动时把文件读回来。 */
    private void load() {
        if (!Files.exists(file)) {
            return;
        }
        try {
            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
            for (String line : lines) {
                if (line.isBlank()) {
                    continue;
                }
                try {
                    OrderRecord r = OrderRecord.fromMap(Json.parseObject(line));
                    byOrderId.put(r.getOrderId(), r);
                } catch (RuntimeException e) {
                    System.out.println("[开张收款] 跳过一行读不懂的订单记录：" + e.getMessage());
                }
            }
            System.out.println("[开张收款] 已从 " + file + " 读回 " + byOrderId.size() + " 笔订单");
        } catch (IOException e) {
            System.out.println("[开张收款] 读取订单文件失败：" + e);
        }
    }

    /** 给调试用：订单列表（按创建顺序）。 */
    public List<Map<String, Object>> dump() {
        List<Map<String, Object>> list = new ArrayList<>();
        for (OrderRecord r : all()) {
            list.add(r.toMap());
        }
        return list;
    }

    /** 订单的键值视图（存盘用）。 */
    static Map<String, Object> view(OrderRecord r) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("orderId", r.getOrderId());
        m.put("aoid", r.getAoid());
        m.put("name", r.getName());
        m.put("price", r.getPrice());
        m.put("orderUid", r.getOrderUid());
        m.put("qr", r.getQr());
        m.put("state", r.getState().name());
        m.put("transactionId", r.getTransactionId());
        m.put("bankType", r.getBankType());
        m.put("buyer", r.getBuyer());
        m.put("paidPrice", r.getPaidPrice());
        m.put("paidTime", r.getPaidTime());
        return m;
    }
}
