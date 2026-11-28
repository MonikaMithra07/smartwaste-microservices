package com.smartwaste.routeservice.dto;

public class BinDTO {
    private Long id;
    private String binCode;
    private Double latitude;
    private Double longitude;
    private Double currentFillPercentage;
    private String status;

    public BinDTO() {}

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