package com.smartwaste.binservice.model;

import jakarta.persistence.*;

@Entity
@Table(name = "bins")
public class Bin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String binCode;
    private Double latitude;
    private Double longitude;
    private Double currentFillPercentage;
    private String status; // NORMAL, CRITICAL

    public Bin() {}

    public Bin(Long id, String binCode, Double latitude, Double longitude, Double currentFillPercentage, String status) {
        this.id = id;
        this.binCode = binCode;
        this.latitude = latitude;
        this.longitude = longitude;
        this.currentFillPercentage = currentFillPercentage;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getBinCode() { return binCode; }
    public void setBinCode(String binCode) { this.binCode = binCode; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public Double getCurrentFillPercentage() { return currentFillPercentage; }
    public void setCurrentFillPercentage(Double currentFillPercentage) { this.currentFillPercentage = currentFillPercentage; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}