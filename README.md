# EyeCare

A web app that helps prevent digital eye strain. It uses the webcam to count how often you blink, and warns you when you blink too little while working on the computer.

## How it works

1. The browser opens your webcam and detects blinks using MediaPipe Face Landmarker.
2. Every minute, the blink count is sent to a Spring Boot REST API.
3. The API stores the count in a MySQL database.
4. If you blink fewer than 8 times in a minute, a warning appears on screen.

The video never leaves your computer. Only the blink count is sent to the backend.

## Tech stack

- Frontend: React, Vite, MediaPipe Tasks Vision
- Backend: Java, Spring Boot, Spring Data JPA
- Database: MySQL

## Project structure

- BackEnd/demo.blinkguard : Spring Boot application
- FrontEnd/blinkguard-ui : React application

## How to run

### 1. Database

Create a MySQL database named blinkguard.

### 2. Backend

Inside BackEnd/demo.blinkguard/src/main/resources, create a file named application.properties with your own details:

    spring.datasource.url=jdbc:mysql://localhost:3306/blinkguard
    spring.datasource.username=YOUR_USERNAME
    spring.datasource.password=YOUR_PASSWORD
    spring.jpa.hibernate.ddl-auto=update

Then run the Application class from your IDE. The API starts on port 8080.

### 3. Frontend

    cd FrontEnd/blinkguard-ui
    npm install
    npm run dev

Open http://localhost:5173 in your browser and allow camera access.

## API

- POST /api/blinks : save a blink record
- GET /api/blinks : list all saved records

## Note

The application.properties file is not included in this repository because it contains database credentials.
