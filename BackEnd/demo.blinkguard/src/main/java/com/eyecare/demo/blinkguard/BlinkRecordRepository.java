package com.eyecare.demo.blinkguard;

import org.springframework.data.jpa.repository.JpaRepository;

public interface BlinkRecordRepository extends JpaRepository<BlinkRecord, Long> {
}