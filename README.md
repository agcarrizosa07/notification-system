# Notification System

## Project Overview

Receives messages by category and fans them out to subscribed users
through their preferred channels (SMS, Email, or Push Notification).
Each delivery attempt is independently logged with its status,
user, channel, and timestamp.

Built with Node.js, Express, and TypeScript on the backend using a
layered architecture (Routes → Controllers → Services → Repositories)
and the Strategy pattern for notification channel management.
PostgreSQL handles persistence via Prisma ORM. Vue 3 powers the frontend.

---

## Architecture & Design Decisions

### Strategy Pattern
Each notification channel (SMS, Email, Push) is implemented as its own 
class behind a shared `INotificationChannel` interface. A central 
`NotificationDispatcher` selects and executes the appropriate channels 
per user at runtime.

This follows the **Open/Closed Principle** — adding a new channel (e.g. 
WhatsApp) only requires creating a new class and registering it in the 
dispatcher. No existing code needs to change.

### Layered Architecture

Routes → Controllers → Services → Repositories → Prisma → PostgreSQL
Each layer has one responsibility:
- **Routes** — map URLs to controllers
- **Controllers** — handle HTTP request/response and input validation
- **Services** — orchestrate business logic
- **Repositories** — abstract all database access
- **Prisma** — the only layer that talks directly to the database

### Per-Entry Logging
Each log entry represents one delivery attempt to one user through 
one channel. This provides granular visibility into every notification — 
if SMS fails for a specific user, that failure is logged independently 
while other channels continue unaffected. This enables fault tolerance 
and future retry logic.

### PostgreSQL over SQLite
PostgreSQL was chosen for its native support for array column types, 
which allows storing each user's subscribed categories and preferred 
channels directly on the user record. Docker Compose is included to 
make running PostgreSQL locally straightforward.

---

## Prerequisites

- Node.js v18+
- Docker Desktop
- npm

---

## Setup

**1. Clone the repository**
```bash
git clone <https://github.com/agcarrizosa07/notification-system.git>
cd notification-system
```

**2. Install backend dependencies**
```bash
cd backend
npm install
```

**3. Install frontend dependencies**
```bash
cd ../frontend
npm install
```

**4. Configure environment variables**

Copy the example env file in the backend folder:
```bash
cd ../backend
cp .env.example .env
```

Or create `backend/.env` manually:
```env
DATABASE_URL="postgresql://admin:password@localhost:5432/notifications"
PORT=3000
```

**5. Start PostgreSQL with Docker**
```bash
cd ..
docker-compose up -d
```

**6. Run database migrations**
```bash
cd backend
npx prisma migrate dev
```

**7. Seed mock users**
```bash
npx prisma db seed
```

---

## Running the Project

**Backend**
```bash
cd backend
npm run dev
```
Runs on `http://localhost:3000`

**Frontend**
```bash
cd frontend
npm run dev
```
Runs on `http://localhost:5173`

---

## API Endpoints

### POST `/api/notifications`
Sends a message to all users subscribed to the given category.

**Request body:**
```json
{
  "category": "Sports",
  "body": "World Cup final tonight"
}
```

**Response:**
```json
{
  "message": {
    "id": 1,
    "category": "Sports",
    "body": "World Cup final tonight",
    "timestamp": "2026-06-03T08:44:55.276Z"
  },
  "notifiedUsers": 4
}
```

### GET `/api/logs`
Returns all notification log entries sorted newest to oldest, 
with full user and message data included.

---

## Running Tests

```bash
cd backend
npm test
```

Tests cover the `NotificationDispatcher` — the core of the system:

- ✅ Sends notifications only to subscribed users
- ✅ Ignores unsubscribed users
- ✅ Fires each channel independently
- ✅ Logs `Failed` status when a channel throws, while others continue
- ✅ Handles empty user list without crashing

---

## Mock Users

| Name              | Subscribed Categories         | Channels         |
|-------------------|-------------------------------|------------------|
| John Doe          | Sports, Finance               | SMS, Email       |
| Jane Doe          | Movies, Finance               | Push, Email      |
| Jason Brody       | Sports                        | SMS              |
| Alex Garcia       | Sports, Movies, Finance       | Email            |
| Betsy Rodriguez   | Finance                       | SMS, Push, Email |
| Lilly Smith       | Sports, Movies, Finance       | SMS, Push, Email |