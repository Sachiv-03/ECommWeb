# Mini-Amazon E-Commerce App

## Setup Instructions

This project consists of a React frontend and a Node.js/Express backend.

### Prerequisites
- Node.js installed
- MongoDB installed and running (default port 27017)

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the database (optional, populates sample products):
   ```bash
   npm run init-db
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The backend runs on `http://localhost:5000`.

### 2. Frontend Setup
1. Navigate to the frontend folder (open a new terminal):
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend runs on `http://localhost:3000`.

### Connection Details
- The frontend is configured to talk to `http://localhost:5000/api`.
- Ensure MongoDB is running before starting the backend.

### Payment Setup (Stripe)
To enable payments, you need Stripe API keys:
1.  **Backend**: Add `STRIPE_SECRET_KEY=sk_test_...` to `backend/.env`.
2.  **Frontend**: Add `VITE_STRIPE_PUBLIC_KEY=pk_test_...` to `frontend/.env.local`.
