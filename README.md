# MediSlot — Clinic Appointment Booking System

A React/Vite clinic booking application with an Express REST API, MongoDB/Mongoose persistence, JWT authentication, role authorization, doctor caching, and asynchronous appointment reminders.

## Features
- Patient registration/login; JWT-based protected routes.
- Doctor directory and live fee calculation (video visits cost 80%).
- Appointment booking, duplicate-slot prevention, cancellation and doctor status progression.
- Combined client-side status and visit-type filters.
- Lazy-loaded DoctorPanel in a separate Vite chunk.
- `node-cache` (60-second TTL) with HIT/MISS response headers and invalidation.
- EventEmitter-based asynchronous reminder simulation.
- Request logging, validation, structured errors and seed data.

## Stack
React, Vite, React Router, Context API, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, node-cache, Node EventEmitter.

## Structure
```text
MediSlot/
├── frontend/                 # React application
├── backend/                  # Express API, models, middleware, events
├── README.md
├── SetB_Report.md
├── .env.example
└── package.json
```

## Prerequisites
- Node.js 18+ and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Installation
From the project root:
```bash
npm install
npm run install:all
```
Copy `backend/.env.example` to `backend/.env`. Copy `frontend/.env.example` to `frontend/.env`. Set `MONGO_URI` and a unique `JWT_SECRET` in backend `.env`.

## MongoDB configuration
Local default:
```env
MONGO_URI=mongodb://127.0.0.1:27017/medislot
```
Start MongoDB service before the API. For Atlas, create a database user, allow your IP in Network Access, and place the Atlas connection string in `backend/.env` (URL-encode special characters in the password). Never commit `.env`.

Seed doctors:
```bash
cd backend
npm run seed
```

## Run
Terminal 1:
```bash
cd backend
npm run dev
```
Terminal 2:
```bash
cd frontend
npm run dev
```
Open http://localhost:5173. API defaults to http://localhost:5000.

## Demo accounts
Register a patient through the UI. Public registration always creates a patient; any submitted role is ignored.

### Create a doctor account
Create a User document directly in MongoDB after hashing the password with bcryptjs. Easiest safe route is to use a one-off Node script from `backend`:
```bash
node -e "const mongoose=require('mongoose'),bcrypt=require('bcryptjs'); (async()=>{await mongoose.connect(process.env.MONGO_URI); const h=await bcrypt.hash('DoctorPass123',12); await mongoose.connection.collection('users').insertOne({name:'Dr Demo',email:'doctor@medislot.test',password:h,phone:'9999999999',role:'doctor',createdAt:new Date(),updatedAt:new Date()}); await mongoose.disconnect()})()"
```
Ensure `MONGO_URI` is loaded from `.env` when running the command (or use a small script that calls `require('dotenv').config()` first). A doctor user can access `/doctor`; the doctor panel is a status-update placeholder. To use doctor endpoints, the user must be a doctor.

## API reference
All API routes are prefixed `/api/v1`.
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register patient |
| POST | `/auth/login` | Public | Login |
| GET | `/doctors` | Public | List doctors; cache HIT/MISS |
| PATCH | `/doctors/:id` | Doctor | Update own/doctor availability or profile |
| POST | `/appointments` | Patient | Book appointment |
| GET | `/appointments/my` | Patient | List own appointments |
| PATCH | `/appointments/:id/cancel` | Owner | Cancel booked appointment |
| PATCH | `/appointments/:id/status` | Doctor | Advance appointment status |

### Example booking body
```json
{"doctorId":"<doctor ObjectId>","date":"2027-01-12","timeSlot":"09:30","visitType":"video"}
```
The API calculates fees itself. Duplicate active doctor/date/slot bookings return 409. A cancelled booking does not block that slot.

## Authentication and authorization
Register/login returns a JWT with `id` and `role`, expiring after one hour. Send `Authorization: Bearer <token>`. `authGuard` verifies it and sets `req.user`; `authorize` enforces roles. Passwords are bcrypt-hashed and excluded from normal User queries.

## Richardson Maturity Model
The API is Level 2: it uses HTTP resources, distinct HTTP methods, and meaningful status codes. It does not implement hypermedia controls (HATEOAS), so it is not Level 3.

## Performance evidence
### DoctorPanel bundle
| Measurement | Value |
|---|---|
| Before lazy loading (single-bundle baseline) | Not measured — capture a baseline build if required |
| After lazy loading — main bundle | See actual `npm run build` output |
| DoctorPanel chunk | See actual `npm run build` output |

### Doctor endpoint cache timings
Do not invent measurements. Run three requests without/after cache expiry or clear server cache, record actual response times:
| Request | MISS response time | HIT response time |
|---|---|---|
| 1 | Placeholder | Placeholder |
| 2 | Placeholder | Placeholder |
| 3 | Placeholder | Placeholder |
| Average | Placeholder | Placeholder |

`X-Cache: MISS` means MongoDB was queried; `X-Cache: HIT` means the cached list was returned.

## Scaling analysis
With three backend instances, in-memory `node-cache` is separate per process and may become inconsistent; an in-process EventEmitter only notifies listeners in the instance that emitted it. Simultaneous bookings can race unless the database enforces uniqueness atomically. In production, use shared Redis caching and a durable message broker/queue (e.g. RabbitMQ/Kafka) with stateless API instances. Add a unique compound index for active slot reservations or use a transaction/atomic reservation document so only one request wins; handle duplicate-key conflicts as HTTP 409. JWT-backed stateless authentication supports horizontal scaling because session state is not held in a single server process.

## Testing
```bash
cd backend && npm test
cd ../frontend && npm run build
```
Backend tests cover key validation and progression helpers; database-dependent integration checks require a running MongoDB. Use Postman/curl for endpoints and browser DevTools for lazy loading and network evidence.

## Evidence honesty
`SetB_Report.md` contains screenshot placeholders. Cache timings, bundle measurements, Postman results, and screenshots must be captured from your own running environment; this repository does not fabricate them.
