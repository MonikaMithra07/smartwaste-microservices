package com.smartwaste.routeservice.dto;

import java.util.List;

public class OptimizedRouteResponse {
    private Double totalDistanceKm;
    private Integer totalCriticalBins;
    private List<BinDTO> pickupSequence;

    public OptimizedRouteResponse() {}

    public OptimizedRouteResponse(Double totalDistanceKm, Integer totalCriticalBins, List<BinDTO> pickupSequence) {
        this.totalDistanceKm = totalDistanceKm;
        this.totalCriticalBins = totalCriticalBins;
        this.pickupSequence = pickupSequence;
    }

    public Double getTotalDistanceKm() { return totalDistanceKm; }
    public void setTotalDistanceKm(Double totalDistanceKm) { this.totalDistanceKm = totalDistanceKm; }

    public Integer getTotalCriticalBins() { return totalCriticalBins; }
    public void setTotalCriticalBins(Integer totalCriticalBins) { this.totalCriticalBins = totalCriticalBins; }

    public List<BinDTO> getPickupSequence() { return pickupSequence; }
    public void setPickupSequence(List<BinDTO> pickupSequence) { this.pickupSequence = pickupSequence; }
}