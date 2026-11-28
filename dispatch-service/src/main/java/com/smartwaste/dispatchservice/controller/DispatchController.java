package com.smartwaste.dispatchservice.controller;

import com.smartwaste.dispatchservice.client.RouteClient;
import com.smartwaste.dispatchservice.model.DispatchManifest;
import com.smartwaste.dispatchservice.repository.DispatchRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dispatch")
public class DispatchController {

    private final DispatchRepository dispatchRepository;
    private final RouteClient routeClient;

    public DispatchController(DispatchRepository dispatchRepository, RouteClient routeClient) {
        this.dispatchRepository = dispatchRepository;
        this.routeClient = routeClient;
    }

    @GetMapping
    public List<DispatchManifest> getAllDispatches() {
        return dispatchRepository.findAll();
    }

    @PostMapping("/assign")
    public ResponseEntity<DispatchManifest> createDispatchAssignment(
            @RequestParam(defaultValue = "AP-16-TX-1001") String truckPlate,
            @RequestParam(defaultValue = "Driver Ramesh") String driverName) {

        // Fetch live route from Route Service (which fetches from Bin Service)
        Map<String, Object> routeData = routeClient.getOptimizedRoute(16.4400, 80.6200);

        Double distance = Double.valueOf(routeData.get("totalDistanceKm").toString());
        Integer binCount = Integer.valueOf(routeData.get("totalCriticalBins").toString());

        DispatchManifest manifest = new DispatchManifest();
        manifest.setTruckPlate(truckPlate);
        manifest.setDriverName(driverName);
        manifest.setTotalDistanceKm(distance);
        manifest.setTotalBinsAssigned(binCount);
        manifest.setStatus("DISPATCHED");
        manifest.setCreatedAt(LocalDateTime.now());

        return ResponseEntity.status(HttpStatus.CREATED).body(dispatchRepository.save(manifest));
    }
}