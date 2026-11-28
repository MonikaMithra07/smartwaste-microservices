package com.smartwaste.binservice.controller;

import com.smartwaste.binservice.model.Bin;
import com.smartwaste.binservice.repository.BinRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bins")
public class BinController {

    private final BinRepository binRepository;

    public BinController(BinRepository binRepository) {
        this.binRepository = binRepository;
    }

    @GetMapping
    public List<Bin> getAllBins() {
        return binRepository.findAll();
    }

    @GetMapping("/critical")
    public List<Bin> getCriticalBins() {
        return binRepository.findByCurrentFillPercentageGreaterThanEqual(80.0);
    }

    @PostMapping
    public Bin createBin(@RequestBody Bin bin) {
        if (bin.getCurrentFillPercentage() == null) {
            bin.setCurrentFillPercentage(0.0);
        }
        bin.setStatus(bin.getCurrentFillPercentage() >= 80.0 ? "CRITICAL" : "NORMAL");
        return binRepository.save(bin);
    }

    @PutMapping("/{id}/fill")
    public ResponseEntity<Bin> updateFillPercentage(@PathVariable Long id, @RequestParam Double fill) {
        return binRepository.findById(id).map(bin -> {
            bin.setCurrentFillPercentage(fill);
            bin.setStatus(fill >= 80.0 ? "CRITICAL" : "NORMAL");
            return ResponseEntity.ok(binRepository.save(bin));
        }).orElse(ResponseEntity.notFound().build());
    }
}