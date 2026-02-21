package com.example.employerportal.service;

import com.example.employerportal.model.Employer;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class EmployerService {

    private final Map<Long, Employer> employerStore = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public EmployerService() {
        create(new Employer(null, "Acme Tech", "John Doe", "john@acmetech.com", "New York"));
        create(new Employer(null, "CloudNova", "Sara Lee", "sara@cloudnova.com", "Seattle"));
    }

    public List<Employer> findAll() {
        return new ArrayList<>(employerStore.values());
    }

    public Employer create(Employer employer) {
        long id = idGenerator.getAndIncrement();
        employer.setId(id);
        employerStore.put(id, employer);
        return employer;
    }

    public Employer update(Long id, Employer employer) {
        employer.setId(id);
        employerStore.put(id, employer);
        return employer;
    }

    public boolean delete(Long id) {
        return employerStore.remove(id) != null;
    }

    public boolean exists(Long id) {
        return employerStore.containsKey(id);
    }
}
