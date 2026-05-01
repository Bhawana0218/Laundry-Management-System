# SmartClean — Laundry Order Management System

A production-grade order management system for dry cleaning stores. Built with a layered architecture, JWT authentication, real-time status tracking, and a React dashboard.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| **Runtime** | Node.js 20 | Non-blocking I/O, huge ecosystem, TypeScript-first |
| **Framework** | Express 5 | Minimal, battle-tested, flexible middleware |
| **Language** | TypeScript | Type safety catches bugs at compile time, not runtime |
| **Database** | MongoDB + Mongoose | Flexible schema for garment sub-documents, fast aggregations for analytics |
| **Validation** | Zod v4 | Schema-first, coercion support, excellent TypeScript inference |
| **Auth** | JWT + bcryptjs | Stateless, scalable, industry standard |
| **Frontend** | React 19 + Vite | Fast HMR, modern React patterns |
| **Styling** | Tailwind CSS v4 | Utility-first, no CSS files to maintain |
| **Charts** | Recharts | Composable, React-native charting |
| **Containerization** | Docker + Compose | Reproducible environments, production-ready |

---

## Features

### Core
- **Order Creation** — Customer info + garment list with auto-calculated total bill
- **Order ID Generation** — Human-readable format: `SC-YYYYMMDD-XXXX`
- **Status Workflow** — `RECEIVED → PROCESSING → READY → DELIVERED` with transition validation
- **Status History** — Full audit trail of every status change with timestamps
- **Order Filtering** — Filter by status, customer name, phone, garment type
- **Pagination** — All list endpoints support `page` + `limit`
- **Dashboard Analytics** — Total orders, revenue, orders by status, 7-day revenue trend

### Bonus
- **JWT Authentication** — Register/login with role-based access (`admin` / `staff`)
- **Estimated Delivery Date** — 2 business days, skips weekends
- **Input Validation** — Zod schemas on every endpoint
- **Structured Logging** — JSON-formatted logs with level, timestamp, metadata
- **Centralized Error Handling** — Consistent error envelope across all endpoints
- **Docker Setup** — Multi-stage builds for both backend and frontend

---

## Project Structure

```
smartclean/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection
│   │   ├── constants/       # Order statuses, garment types
│   │   ├── controllers/     # HTTP adapters (thin layer)
│   │   ├── middleware/      # Auth, validation, error handler
│   │   │   └── schemas/     # Zod validation schemas
│   │   ├── models/          # Mongoose schemas
│   │   ├── repositories/    # All DB queries
│   │   ├── routes/          # Express routers
│   │   ├── services/        # Business logic
│   │   ├── types/           # TypeScript interfaces
│   │   ├── utils/           # Logger, response helpers, ID generator
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Entry point + graceful shutdown
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios client + API functions
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Auth context
│   │   ├── pages/           # Route-level page components
│   │   └── types/           # Shared TypeScript types
│   ├── Dockerfile
│   └── vite.config.ts
├── docker-compose.yml
└── .env.example
```

---

## API Reference

### Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register a new user |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | ✓ | Get current user info |

### Orders

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | ✓ | Create a new order |
| GET | `/api/orders` | ✓ | List orders (filterable, paginated) |
| GET | `/api/orders/:orderId` | ✓ | Get single order by ID |
| PATCH | `/api/orders/:orderId/status` | ✓ | Advance order status |

**Query params for GET /api/orders:**
- `status` — `RECEIVED | PROCESSING | READY | DELIVERED`
- `customerName` — partial match, case-insensitive
- `phoneNumber` — partial match
- `garmentType` — exact match
- `page` — default `1`
- `limit` — default `10`, max `100`

### Dashboard

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/dashboard` | ✓ | Analytics summary |

---

## API Examples

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "secret123", "role": "admin"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "secret123"}'
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Rahul Sharma",
    "phoneNumber": "9876543210",
    "garments": [
      { "type": "Shirt", "quantity": 3, "pricePerItem": 50 },
      { "type": "Pants", "quantity": 2, "pricePerItem": 80 }
    ]
  }'
```

### Update Status
```bash
curl -X PATCH http://localhost:5000/api/orders/SC-20240430-A3F2/status \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"status": "PROCESSING", "note": "Picked up from counter"}'
```

### Response Envelope
Every response follows this shape:
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": { ... },
  "meta": { "page": 1, "limit": 10, "total": 42, "totalPages": 5 }
}
```

---

## Database Schema

### Order
```
orderId           String   (unique, indexed) — SC-YYYYMMDD-XXXX
customerName      String   (indexed for search)
phoneNumber       String   (indexed for search)
garments[]        Array
  ├── type        Enum     (Shirt | Pants | Saree | ...)
  ├── quantity    Number
  └── pricePerItem Number
totalBill         Number   (computed on creation)
status            Enum     (RECEIVED | PROCESSING | READY | DELIVERED, indexed)
statusHistory[]   Array
  ├── status      Enum
  ├── changedAt   Date
  └── note        String?
estimatedDeliveryDate Date
createdAt         Date     (auto)
updatedAt         Date     (auto)
```

### User
```
username      String  (unique, lowercase)
passwordHash  String  (bcrypt, 12 rounds)
role          Enum    (admin | staff)
```

---

## Setup

### Local Development

```bash
# 1. Clone and navigate
cd smartclean

# 2. Backend
cd backend
npm install
# Edit .env — set MONGO_URI and JWT_SECRET
npm run dev

# 3. Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`  
Frontend runs on `http://localhost:5173`

### Docker

```bash
# From smartclean/
cp .env.example .env
# Fill in MONGO_URI and JWT_SECRET in .env

docker-compose up --build
```

Frontend: `http://localhost:3000`  
API: `http://localhost:5000`

---

## AI Usage Report

### Prompts Used
- Architecture design: "Design a production-grade layered Node.js/Express/TypeScript system for a laundry order management system"
- Schema design: "Design MongoDB schemas for orders with garment sub-documents and status history"
- Zod validation: "Write Zod v4 schemas for order creation and status update"
- Frontend: "Build a React dashboard with order list, create form, and analytics charts"

### What AI Did Well
- Scaffolded the full layered architecture (Controller → Service → Repository) correctly
- Generated consistent TypeScript types across all layers
- Wrote the MongoDB aggregation pipeline for dashboard analytics
- Produced clean, readable code with proper separation of concerns

### What AI Got Wrong / Needed Fixing
- **Zod v4 API changes**: AI used `required_error`, `invalid_type_error`, and `errorMap` which are Zod v3 APIs. Zod v4 uses `error` for all custom messages — fixed manually
- **ESM module config**: `package.json` was missing `"type": "module"` causing TS1295 errors with `verbatimModuleSyntax` — added manually
- **Recharts types**: Tooltip `formatter` prop type was too strict — cast fixed manually

### What Was Improved Manually
- Added `"type": "module"` to backend `package.json`
- Migrated all Zod schemas from v3 to v4 API
- Fixed Recharts TypeScript formatter type
- Added Vite proxy config to avoid CORS in development
- Added nginx SPA routing config for Docker deployment
