# Database scripts

## Create collections and seed data (verify in Compass)

From the **backend** folder run:

```bash
npm run init-db
```

Or directly:

```bash
node scripts/init-db.js
```

This script:

1. Connects to MongoDB using `MONGO_URI` from your `.env`
2. Creates the three collections if they don't exist: **users**, **products**, **orders**
3. If **products** is empty, inserts 3 sample products so you can see data in Compass

Safe to run multiple times; it won't duplicate collections or re-seed products if they already exist.

---

## How to verify in MongoDB Compass

1. **Open MongoDB Compass** and connect using the same URI as in your `.env`:
   - Local: `mongodb://localhost:27017`
   - Your database name is the path after the host (e.g. **mini-amazon** from `mongodb://localhost:27017/mini-amazon`).

2. In the left sidebar, click the database (e.g. **mini-amazon**).

3. You should see three collections:
   - **users** – created by the script; documents appear when users register
   - **products** – created by the script; contains 3 sample products after seed
   - **orders** – created by the script; documents appear when users place orders

4. Click a collection name to view documents. After running `init-db`, **products** should show 3 documents. **users** and **orders** will be empty until you register or place an order via the app.
