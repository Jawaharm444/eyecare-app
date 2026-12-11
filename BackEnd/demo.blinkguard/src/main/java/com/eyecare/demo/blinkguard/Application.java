package com.eyecare.demo.blinkguard;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.time.LocalDateTime;

@SpringBootApplication
public class Application {

	public static void main(String[] args) {
		SpringApplication.run(Application.class, args);
	}

	@Entity
	public static class BlinkRecord {

		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
		private Long id;

		private int blinkCount;

		private int durationSeconds;

		private LocalDateTime recordedAt = LocalDateTime.now();

		public Long getId() {
			return id;
		}

		public void setId(Long id) {
			this.id = id;
		}

		public int getBlinkCount() {
			return blinkCount;
		}

		public void setBlinkCount(int blinkCount) {
			this.blinkCount = blinkCount;
		}

		public int getDurationSeconds() {
			return durationSeconds;
		}

		public void setDurationSeconds(int durationSeconds) {
			this.durationSeconds = durationSeconds;
		}

		public LocalDateTime getRecordedAt() {
			return recordedAt;
		}

		public void setRecordedAt(LocalDateTime recordedAt) {
			this.recordedAt = recordedAt;
		}
	}
}
