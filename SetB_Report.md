# ITUE301 Advanced Web Development and Frameworks — Set B Report

**Project:** MediSlot – Clinic Appointment Booking System  
**Student:** Mahek Patel  
**Student ID:** 24AIML040

## 1. Objective
To develop a React-based clinic appointment booking system backed by an Express REST API and MongoDB, demonstrating component architecture, API consumption, lazy loading, authentication, caching and event-driven processing.

## 2. Implementation summary
- React component architecture with `AuthContext`, `ProtectedRoute`, `AppointmentCard` and four required pages.
- Express API with eight endpoints, JWT authentication, role authorization, request logging and validation.
- Mongoose User, Doctor and Appointment models, indexes, server-side fee calculation and slot-conflict checks.
- Doctor list cache (`node-cache`, 60 seconds) with `X-Cache` headers.
- Appointment reminder emitted asynchronously through a shared EventEmitter instance.

## 3. Screenshots and evidence
Replace each placeholder with an authentic screenshot captured from the running application. Do not submit the placeholders as evidence.

### 3.1 MyAppointmentsPage
[SCREENSHOT PLACEHOLDER — MyAppointmentsPage showing AppointmentCards, status badges, status filter and visit-type filter]

### 3.2 Successful booking
[SCREENSHOT PLACEHOLDER — Postman POST `/api/v1/appointments` returning HTTP 201 and appointmentNo]

### 3.3 Duplicate booking
[SCREENSHOT PLACEHOLDER — Postman duplicate active doctor/date/time request returning HTTP 409]

### 3.4 Lazy-loaded build output
[SCREENSHOT PLACEHOLDER — `npm run build` output showing a separate DoctorPanel chunk]

### 3.5 Slow 3G lazy-loading verification
[SCREENSHOT PLACEHOLDER — Browser DevTools Network tab with Slow 3G selected; DoctorPanel chunk requested only when `/doctor` is opened]

### 3.6 Cache MISS and HIT
[SCREENSHOT PLACEHOLDER — Postman response headers showing `X-Cache: MISS` and `X-Cache: HIT`]

### 3.7 Asynchronous reminder
[SCREENSHOT PLACEHOLDER — Server console showing POST response/appointment saved before `[REMINDER] done`]

### 3.8 MongoDB persistence
[SCREENSHOT PLACEHOLDER — MongoDB Compass showing saved Appointment document]

## 4. Performance measurements
Record actual results from your system.

| Request | MISS response time | HIT response time |
|---|---|---|
| 1 | ______ ms | ______ ms |
| 2 | ______ ms | ______ ms |
| 3 | ______ ms | ______ ms |
| Average | ______ ms | ______ ms |

Bundle sizes: main bundle ______; DoctorPanel chunk ______. Baseline before lazy loading ______.

## 5. Conclusion
MediSlot demonstrates a full-stack appointment workflow with protected routes, role-based access, REST APIs, MongoDB persistence, client-side filtering, lazy loading, caching and asynchronous event processing. Final performance evidence and screenshots should be added after execution in the examination environment.
