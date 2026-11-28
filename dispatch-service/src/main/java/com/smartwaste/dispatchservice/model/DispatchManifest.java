package com.smartwaste.dispatchservice.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "dispatch_orders")
public class DispatchManifest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String truckPlate;
    private String driverName;
    private Double totalDistanceKm;
    private Integer totalBinsAssigned;
    private String status; // PENDING, DISPATCHED, COMPLETED
    private LocalDateTime createdAt;

    public DispatchManifest() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTruckPlate() { return truckPlate; }
    public void setTruckPlate(String truckPlate) { this.truckPlate = truckPlate; }

    public String getDriverName() { return driverName; }
    public void setDriverName(String driverName) { this.driverName = driverName; }

    public Double getTotalDistanceKm() { return totalDistanceKm; }
    public void setTotalDistanceKm(Double totalDistanceKm) { this.totalDistanceKm = totalDistanceKm; }

    public Integer getTotalBinsAssigned() { return totalBinsAssigned; }
    public void setTotalBinsAssigned(Integer totalBinsAssigned) { this.totalBinsAssigned = totalBinsAssigned; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}