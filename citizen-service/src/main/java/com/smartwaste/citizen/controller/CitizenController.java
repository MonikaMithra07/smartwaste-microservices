package com.smartwaste.citizen.controller;

import com.smartwaste.citizen.model.CitizenReport;
import com.smartwaste.citizen.repository.CitizenReportRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/citizen")
@CrossOrigin(origins = "*")
public class CitizenController {

    private final CitizenReportRepository repository;

    public CitizenController(CitizenReportRepository repository) {
        this.repository = repository;
    }

    @PostMapping("/report")
    public ResponseEntity<CitizenReport> submitReport(@RequestBody CitizenReport report) {
        CitizenReport saved = repository.save(report);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/reports")
    public ResponseEntity<List<CitizenReport>> getAllReports() {
        return ResponseEntity.ok(repository.findAll());
    }

    @GetMapping("/reports/my")
    public ResponseEntity<List<CitizenReport>> getMyReports(@RequestParam String email) {
        return ResponseEntity.ok(repository.findByCitizenEmail(email));
    }

    @PutMapping("/reports/{id}/status")
    public ResponseEntity<CitizenReport> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return repository.findById(id).map(r -> {
            r.setStatus(status);
            return ResponseEntity.ok(repository.save(r));
        }).orElse(ResponseEntity.notFound().build());
    }
}