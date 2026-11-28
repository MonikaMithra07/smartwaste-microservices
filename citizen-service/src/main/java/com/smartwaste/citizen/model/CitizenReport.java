package com.smartwaste.citizen.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "citizen_reports")
public class CitizenReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String citizenEmail;

    @Column(nullable = false)
    private String binCode;

    private String issueType; // e.g. "OVERFLOW", "DAMAGED", "ODOR"
    private String description;
    
    private String status; // "PENDING", "IN_PROGRESS", "RESOLVED"
    private LocalDateTime reportedAt;

    public CitizenReport() {
        this.reportedAt = LocalDateTime.now();
        this.status = "PENDING";
    }

    public CitizenReport(String citizenEmail, String binCode, String issueType, String description) {
        this.citizenEmail = citizenEmail;
        this.binCode = binCode;
        this.issueType = issueType;
        this.description = description;
        this.status = "PENDING";
        this.reportedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCitizenEmail() { return citizenEmail; }
    public void setCitizenEmail(String citizenEmail) { this.citizenEmail = citizenEmail; }

    public String getBinCode() { return binCode; }
    public void setBinCode(String binCode) { this.binCode = binCode; }

    public String getIssueType() { return issueType; }
    public void setIssueType(String issueType) { this.issueType = issueType; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getReportedAt() { return reportedAt; }
    public void setReportedAt(LocalDateTime reportedAt) { this.reportedAt = reportedAt; }
}