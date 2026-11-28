package com.smartwaste.routeservice.controller;

import com.smartwaste.routeservice.dto.OptimizedRouteResponse;
import com.smartwaste.routeservice.service.RouteOptimizationService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/routes")
public class RouteController {

    private final RouteOptimizationService routeService;

    public RouteController(RouteOptimizationService routeService) {
        this.routeService = routeService;
    }

    @GetMapping("/optimize")
    public OptimizedRouteResponse getOptimizedRoute(
            @RequestParam(defaultValue = "16.4400") Double depotLat,
            @RequestParam(defaultValue = "80.6200") Double depotLng) {
        return routeService.calculateOptimizedRoute(depotLat, depotLng);
    }
}