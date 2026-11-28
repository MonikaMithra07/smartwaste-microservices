package com.smartwaste.binservice.simulator;

import com.smartwaste.binservice.model.Bin;
import com.smartwaste.binservice.repository.BinRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Random;

@Component
@EnableScheduling
public class TelemetrySimulator {

    private final BinRepository binRepository;
    private final Random random = new Random();

    public TelemetrySimulator(BinRepository binRepository) {
        this.binRepository = binRepository;
    }

    @PostConstruct
    public void seedInitialBins() {
        if (binRepository.count() == 0) {
            binRepository.save(new Bin(null, "BIN-101", 16.4430, 80.6220, 45.0, "NORMAL"));
            binRepository.save(new Bin(null, "BIN-102", 16.4455, 80.6250, 82.0, "CRITICAL"));
            binRepository.save(new Bin(null, "BIN-103", 16.4410, 80.6280, 88.0, "CRITICAL"));
            binRepository.save(new Bin(null, "BIN-104", 16.4480, 80.6210, 30.0, "NORMAL"));
            binRepository.save(new Bin(null, "BIN-105", 16.4390, 80.6240, 91.0, "CRITICAL"));
        }
    }

    @Scheduled(fixedRate = 20000)
    public void simulateWasteGeneration() {
        List<Bin> bins = binRepository.findAll();
        if (!bins.isEmpty()) {
            Bin b = bins.get(random.nextInt(bins.size()));
            double updated = Math.min(100.0, b.getCurrentFillPercentage() + 8.0);
            b.setCurrentFillPercentage(Math.round(updated * 10.0) / 10.0);
            b.setStatus(updated >= 80.0 ? "CRITICAL" : "NORMAL");
            binRepository.save(b);
        }
    }
}