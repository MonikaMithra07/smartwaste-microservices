package com.smartwaste.auth.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class CloudGatewayDemoController {

    private final List bins = new CopyOnWriteArrayList();
    private final List dispatches = new CopyOnWriteArrayList();
    private final List complaints = new CopyOnWriteArrayList();
    private final List vehicles = new CopyOnWriteArrayList();
    private final List routes = new CopyOnWriteArrayList();

    public CloudGatewayDemoController() {
        bins.add(createItem("id", 101, "binCode", "BIN-VJA-01", "location", "Benz Circle North", "zone", "Zone-A", "fillLevel", 88, "status", "CRITICAL", "battery", 92));
        bins.add(createItem("id", 102, "binCode", "BIN-VJA-02", "location", "MG Road Market", "zone", "Zone-A", "fillLevel", 64, "status", "NORMAL", "battery", 87));
        bins.add(createItem("id", 103, "binCode", "BIN-VJA-03", "location", "Eluru Road Junction", "zone", "Zone-B", "fillLevel", 94, "status", "CRITICAL", "battery", 79));
        bins.add(createItem("id", 104, "binCode", "BIN-VJA-04", "location", "Kanaka Durga Nagar", "zone", "Zone-B", "fillLevel", 41, "status", "NORMAL", "battery", 95));
        bins.add(createItem("id", 105, "binCode", "BIN-VJA-05", "location", "Patamata High Street", "zone", "Zone-C", "fillLevel", 82, "status", "CRITICAL", "battery", 84));

        dispatches.add(createItem("id", 1, "binCode", "BIN-VJA-01", "vehicleId", "AP16-SW-101", "driverName", "Ramesh K.", "status", "IN_PROGRESS"));
        dispatches.add(createItem("id", 2, "binCode", "BIN-VJA-03", "vehicleId", "AP16-SW-102", "driverName", "Suresh M.", "status", "PENDING"));

        complaints.add(createItem("id", 501, "citizenName", "Ananya R.", "location", "Benz Circle", "description", "Overflowing organic waste container near bus stop", "status", "OPEN"));
        complaints.add(createItem("id", 502, "citizenName", "Karthik V.", "location", "Patamata", "description", "Missed morning collection pickup", "status", "RESOLVED"));

        vehicles.add(createItem("id", 1, "plateNumber", "AP16-SW-101", "driver", "Ramesh K.", "capacityKg", 5000, "status", "ACTIVE"));
        vehicles.add(createItem("id", 2, "plateNumber", "AP16-SW-102", "driver", "Suresh M.", "capacityKg", 4500, "status", "AVAILABLE"));

        routes.add(createItem("id", 1, "routeName", "Zone-A Priority Loop", "stops", Arrays.asList("BIN-VJA-01", "BIN-VJA-02"), "distanceKm", 11.4, "estimatedMinutes", 32, "status", "OPTIMIZED"));
        routes.add(createItem("id", 2, "routeName", "Zone-B & C Express", "stops", Arrays.asList("BIN-VJA-03", "BIN-VJA-05"), "distanceKm", 14.8, "estimatedMinutes", 41, "status", "OPTIMIZED"));
    }

    private Map<String, Object> createItem(Object... kv) {
        Map<String, Object> map = new HashMap<>();
        for (int i = 0; i < kv.length; i += 2) {
            map.put(String.valueOf(kv[i]), kv[i + 1]);
        }
        map.put("lastUpdated", Instant.now().toString());
        return map;
    }

    @GetMapping("/bins")
    public List getAllBins() {
        return bins;
    }

    @GetMapping("/bins/critical")
    public List getCriticalBins() {
        List critical = new ArrayList<>();
        for (Object obj : bins) {
            Map b = (Map) obj;
            int fill = ((Number) b.getOrDefault("fillLevel", 0)).intValue();
            if (fill >= 80) {
                critical.add(b);
            }
        }
        return critical;
    }

    @PostMapping("/bins")
    public Map createBin(@RequestBody Map<String, Object> payload) {
        Map<String, Object> bin = new HashMap<>(payload);
        bin.putIfAbsent("id", bins.size() + 101);
        int fill = ((Number) bin.getOrDefault("fillLevel", 0)).intValue();
        bin.putIfAbsent("status", fill >= 80 ? "CRITICAL" : "NORMAL");
        bin.put("lastUpdated", Instant.now().toString());
        bins.add(bin);
        return bin;
    }

    @PutMapping("/bins/{id}/fill")
    public ResponseEntity updateFill(@PathVariable int id, @RequestBody(required = false) Map<String, Object> body) {
        int newFill = (body != null && body.get("fillLevel") != null) ? ((Number) body.get("fillLevel")).intValue() : 20;
        for (Object obj : bins) {
            Map b = (Map) obj;
            if (((Number) b.get("id")).intValue() == id) {
                b.put("fillLevel", newFill);
                b.put("status", newFill >= 80 ? "CRITICAL" : "NORMAL");
                b.put("lastUpdated", Instant.now().toString());
                return ResponseEntity.ok(b);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping({"/telemetry", "/telemetry/latest"})
    public List getTelemetry() {
        return bins;
    }

    @GetMapping("/dispatch")
    public List getDispatches() {
        return dispatches;
    }

    @PostMapping({"/dispatch", "/dispatch/assign"})
    public Map assignDispatch(@RequestBody Map<String, Object> payload) {
        Map<String, Object> item = new HashMap<>(payload);
        item.putIfAbsent("id", dispatches.size() + 1);
        item.putIfAbsent("status", "ASSIGNED");
        item.put("assignedAt", Instant.now().toString());
        dispatches.add(item);
        return item;
    }

    @GetMapping("/citizens/complaints")
    public List getComplaints() {
        return complaints;
    }

    @PostMapping("/citizens/complaints")
    public Map submitComplaint(@RequestBody Map<String, Object> payload) {
        Map<String, Object> item = new HashMap<>(payload);
        item.putIfAbsent("id", complaints.size() + 501);
        item.putIfAbsent("status", "OPEN");
        item.put("createdAt", Instant.now().toString());
        complaints.add(item);
        return item;
    }

    @GetMapping("/vehicles")
    public List getVehicles() {
        return vehicles;
    }

    @GetMapping("/routes")
    public List getRoutes() {
        return routes;
    }

    @PostMapping("/routes/optimize")
    public Map optimizeRoute(@RequestBody(required = false) Map<String, Object> payload) {
        List<String> criticalCodes = new ArrayList<>();
        for (Object obj : bins) {
            Map b = (Map) obj;
            int fill = ((Number) b.getOrDefault("fillLevel", 0)).intValue();
            if (fill >= 80) {
                criticalCodes.add(String.valueOf(b.get("binCode")));
            }
        }
        Map<String, Object> optimized = new HashMap<>();
        optimized.put("id", routes.size() + 1);
        optimized.put("routeName", "AI Optimized Critical Sweep #" + (routes.size() + 1));
        optimized.put("stops", criticalCodes);
        optimized.put("distanceKm", 9.6);
        optimized.put("estimatedMinutes", 26);
        optimized.put("status", "OPTIMIZED");
        routes.add(optimized);
        return optimized;
    }

    @GetMapping("/users")
    public List getUsers() {
        List users = new ArrayList<>();
        users.add(createItem("id", 1, "name", "System Admin", "email", "admin@smartwaste.com", "role", "ADMIN"));
        users.add(createItem("id", 2, "name", "Field Operator", "email", "operator@smartwaste.com", "role", "OPERATOR"));
        return users;
    }
}