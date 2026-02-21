package com.example.employerportal.controller;

import com.example.employerportal.model.Employer;
import com.example.employerportal.service.EmployerService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employers")
@CrossOrigin(origins = "${app.cors.allowed-origin:http://localhost:5173}")
public class EmployerController {

    private final EmployerService employerService;

    public EmployerController(EmployerService employerService) {
        this.employerService = employerService;
    }

    @GetMapping
    public List<Employer> getAll() {
        return employerService.findAll();
    }

    @PostMapping
    public ResponseEntity<Employer> create(@Valid @RequestBody Employer employer) {
        return new ResponseEntity<>(employerService.create(employer), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Employer> update(@PathVariable Long id, @Valid @RequestBody Employer employer) {
        if (!employerService.exists(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(employerService.update(id, employer));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!employerService.delete(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}
