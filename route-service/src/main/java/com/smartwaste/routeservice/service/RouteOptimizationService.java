package com.smartwaste.routeservice.service;

import com.smartwaste.routeservice.client.BinClient;
import com.smartwaste.routeservice.dto.BinDTO;
import com.smartwaste.routeservice.dto.OptimizedRouteResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class RouteOptimizationService {

    private final BinClient binClient;

    public RouteOptimizationService(BinClient binClient) {
        this.binClient = binClient;
    }

    public OptimizedRouteResponse calculateOptimizedRoute(Double depotLat, Double depotLng) {
        // 1. Fetch live critical bins using OpenFeign from BIN-SERVICE
        List<BinDTO> unvisited = new ArrayList<>(binClient.getCriticalBins());
        List<BinDTO> orderedPath = new ArrayList<>();

        if (unvisited.isEmpty()) {
            return new OptimizedRouteResponse(0.0, 0, orderedPath);
        }

        double currentLat = depotLat;
        double currentLng = depotLng;
        double totalDistance = 0.0;

        // 2. Greedy Nearest Neighbor Algorithm
        while (!unvisited.isEmpty()) {
            int nearestIndex = -1;
            double shortestDistance = Double.MAX_VALUE;

            for (int i = 0; i < unvisited.size(); i++) {
                BinDTO candidate = unvisited.get(i);
                double d = calculateHaversineDistance(
                        currentLat, currentLng,
                        candidate.getLatitude(), candidate.getLongitude()
                );
                if (d < shortestDistance) {
                    shortestDistance = d;
                    nearestIndex = i;
                }
            }

            BinDTO chosen = unvisited.remove(nearestIndex);
            orderedPath.add(chosen);
            totalDistance += shortestDistance;
            currentLat = chosen.getLatitude();
            currentLng = chosen.getLongitude();
        }

        // 3. Round total distance to 2 decimal places
        double roundedDistance = Math.round(totalDistance * 100.0) / 100.0;
        return new OptimizedRouteResponse(roundedDistance, orderedPath.size(), orderedPath);
    }

    private double calculateHaversineDistance(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; // Earth radius in km
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}