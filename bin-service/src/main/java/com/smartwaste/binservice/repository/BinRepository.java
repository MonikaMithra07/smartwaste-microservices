package com.smartwaste.binservice.repository;

import com.smartwaste.binservice.model.Bin;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BinRepository extends JpaRepository<Bin, Long> {
    List<Bin> findByCurrentFillPercentageGreaterThanEqual(Double threshold);
}