# Multi-Store Order Management System

A full-stack order management system supporting multiple stores, built with **Node.js/Express**, **MongoDB**, **Socket.IO**, and **Next.js**.

---

## 🌐 Live Deployment

- **Frontend (Vercel):** https://order-management-system-henna-three.vercel.app/
- **Backend API (Render):** https://order-management-system-c2dc.onrender.com

> Note: The backend is on Render's free tier, so the first request after inactivity may take 30–50 seconds (cold start).

---

## 📁 Project Structure

```
order-management-system/
├── backend/
│   ├── server.js
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── models/
│   │   ├── Order.js
│   │   └── OrderArchive.js
│   ├── controllers/
│   │   ├── orderController.js
│   │   ├── archiveController.js
│   │   └── analyticsController.js
│   ├── routes/
│   │   ├── orderRoutes.js
│   │   ├── archiveRoutes.js
│   │   └── analyticsRoutes.js
│   ├── middlewares/
│   │   ├── validate.js            # Zod validation middleware
│   │   ├── asyncHandler.js        # Wraps async controllers, forwards errors
│   │   └── errorHandler.js        # Centralized error handler
│   ├── schemas/
│   │   └── orderSchema.js         # Zod schemas
│   └── .env
│
└── frontend/
    └── src/
        ├── app/
        │   ├── layout.js
        │   ├── orders/
        │   │   ├── create/page.js  # Page 1: Create Order
        │   │   ├── page.js         # Page 2: Orders List
        │   │   └── [id]/page.js    # Page 3: Order Detail + Status Update
        ├── components/
        │   ├── OrderForm.js
        │   ├── OrderList.js
        │   └── OrderDetail.js
        ├── lib/
        │   ├── api.js               # Centralized API calls
        │   └── socket.js            # Socket.IO client instance
        └── providers/
            └── QueryProvider.js      # React Query provider
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Validation | Zod |
| Real-time | Socket.IO |
| Frontend | Next.js (App Router), React |
| State/Data Fetching | TanStack React Query |
| Styling | Tailwind CSS |

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local instance or MongoDB Atlas connection string)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

Run the backend:

```bash
npm run dev
```

Server starts at `http://localhost:5000`. You should see:
```
Server running on port 5000
MongoDB connected successfully
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file in `frontend/` with:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Run the frontend:

```bash
npm run dev
```

App runs at `http://localhost:3000`.

### 3. Usage

- Visit `http://localhost:3000/orders/create` to create a new order
- Visit `http://localhost:3000/orders` to view/filter orders by Store ID (real-time updates via Socket.IO)
- Click any order to view details and update its status

---

## 📚 API Documentation

### Order Management

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/orders` | Create a new order |
| `GET` | `/orders?store_id=&page=&limit=` | Fetch paginated orders for a store |
| `GET` | `/orders/:id` | Fetch a single order by ID |
| `PATCH` | `/orders/:id/status` | Update order status |

**POST /orders** — Request body:
```json
{
  "store_id": "store123",
  "items": [
    { "item_id": "item1", "qty": 2 },
    { "item_id": "item2", "qty": 1 }
  ],
  "total_amount": 450
}
```

**PATCH /orders/:id/status** — Request body:
```json
{
  "status": "PREPARING"
}
```
Valid status values: `PLACED`, `PREPARING`, `COMPLETED`

---

### Archival

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/archive-old-orders` | Moves orders older than 30 days from `orders` to `orderarchives` collection |

Live: `POST https://order-management-system-c2dc.onrender.com/archive-old-orders`

Response:
```json
{
  "success": true,
  "message": "5 orders archived successfully",
  "archivedCount": 5
}
```

---

### Analytics

| Method | Endpoint | Description | Live URL |
|---|---|---|---|
| `GET` | `/analytics/orders-per-day` | Count of orders grouped by date | [Test](https://order-management-system-c2dc.onrender.com/analytics/orders-per-day) |
| `GET` | `/analytics/revenue-per-store` | Total revenue and order count grouped by store | [Test](https://order-management-system-c2dc.onrender.com/analytics/revenue-per-store) |
| `GET` | `/analytics/top-selling-items` | Top 5 items by quantity sold | [Test](https://order-management-system-c2dc.onrender.com/analytics/top-selling-items) |

---

## 🔌 Real-Time Events (Socket.IO)

The frontend connects to the backend's Socket.IO server and joins a room named after the `store_id` currently being viewed.

**Client → Server**
| Event | Payload | Description |
|---|---|---|
| `join_store` | `storeId (string)` | Joins the room for a specific store's updates |

**Server → Client**
| Event | Payload | Description |
|---|---|---|
| `new_order` | Order object | Emitted when a new order is created for the store |
| `order_status_updated` | Order object | Emitted when an order's status changes |

Reconnection is handled automatically by Socket.IO's built-in retry mechanism.

---

## 🗄️ Database Design & Indexing

**`orders` collection**
- Index on `store_id` (single field) — for fast filtering by store
- Compound index on `{ store_id: 1, created_at: -1 }` — optimizes the common query pattern of "orders for a store, sorted newest first"

**`orderarchives` collection**
- Index on `store_id`
- Stores `original_id` (reference to the original order) and `archived_at` (audit timestamp)

---

## ✅ Design Decisions & Assumptions

- **Validation**: All write endpoints (`POST`, `PATCH`) are validated using Zod schemas before reaching the controller.
- **Error Handling**: Centralized via `asyncHandler` (catches async errors) + `errorHandler` middleware (formats Mongoose `CastError`/`ValidationError` and generic errors into consistent JSON responses).
- **Pagination**: Implemented via `page`/`limit` query params with `skip`/`limit` on the Mongo query — a reasonable trade-off for this dataset scale (cursor-based pagination would be considered at much larger scale).
- **Archival threshold**: Fixed at 30 days as specified; safely inserts into the archive collection before deleting from the live collection to avoid data loss on partial failure.
- **Real-time scope**: Events are scoped per-store using Socket.IO rooms rather than a global broadcast, to avoid unnecessary traffic to unrelated clients.
