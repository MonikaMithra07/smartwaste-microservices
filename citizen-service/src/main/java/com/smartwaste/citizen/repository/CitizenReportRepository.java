package com.smartwaste.citizen.repository;

import com.smartwaste.citizen.model.CitizenReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CitizenReportRepository extends JpaRepository<CitizenReport, Long> {
    List<CitizenReport> findByCitizenEmail(String citizenEmail);
    List<CitizenReport> findByStatus(String status);
}