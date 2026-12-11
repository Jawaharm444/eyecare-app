package com.eyecare.demo.blinkguard;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/blinks")
@CrossOrigin(origins = "*")
public class BlinkController {

    private final BlinkRecordRepository repository;

    public BlinkController(BlinkRecordRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public BlinkRecord save(@RequestBody BlinkRecord record) {
        return repository.save(record);
    }

    @GetMapping
    public List<BlinkRecord> getAll() {
        return repository.findAll();
    }
}