package com.smartwaste.dispatchservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.Map;

@FeignClient(name = "ROUTE-SERVICE")
public interface RouteClient {
    @GetMapping("/api/routes/optimize")
    Map<String, Object> getOptimizedRoute(@RequestParam Double depotLat, @RequestParam Double depotLng);
}