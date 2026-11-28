package com.smartwaste.dispatchservice.repository;

import com.smartwaste.dispatchservice.model.DispatchManifest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DispatchRepository extends JpaRepository<DispatchManifest, Long> {
}