package com.smartwaste.routeservice.client;

import com.smartwaste.routeservice.dto.BinDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@FeignClient(name = "BIN-SERVICE")
public interface BinClient {
    @GetMapping("/api/bins/critical")
    List<BinDTO> getCriticalBins();
}