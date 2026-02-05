# Connect MongoDB to the Backend – Step by Step

Your backend is already set up to use MongoDB with Mongoose. Follow these steps to get a database running and connect it.

---

## Option A: MongoDB Atlas (cloud, free tier)

Best if you don’t want to install MongoDB locally.

### 1. Create an Atlas account and cluster

1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Sign up or log in.
3. Create a **free** cluster (e.g. M0).
4. Choose a cloud provider and region close to you, then click **Create**.

### 2. Create a database user

1. In the left sidebar, go to **Database Access** → **Add New Database User**.
2. Choose **Password** authentication.
3. Set a **username** and **password** (save the password somewhere safe).
4. Set role: **Atlas Admin** (or “Read and write to any database”).
5. Click **Add User**.

### 3. Allow network access

1. Go to **Network Access** → **Add IP Address**.
2. For development you can click **Allow Access from Anywhere** (adds `0.0.0.0/0`).
3. Confirm with **Add IP Address**.

### 4. Get the connection string

1. Go to **Database** → **Connect** on your cluster.
2. Choose **Connect your application**.
3. Copy the connection string. It looks like:
   ```text
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<username>` and `<password>` with your database user.  
   If the password has special characters (e.g. `#`, `@`), encode them in URL format (e.g. `@` → `%40`).

### 5. Add the URI to your backend

1. In the backend folder, copy the example env file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and set:
   ```env
   MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/mini-amazon?retryWrites=true&w=majority
   ```
   Use your real username, password, and cluster host. The `mini-amazon` part is the database name (you can change it).
3. Ensure you also have:
   ```env
   JWT_SECRET=some-long-random-string-for-jwt
   ```

### 6. Start the server

From the backend folder:

```bash
npm start
```

You should see:

- `✅ MongoDB Connected`
- `🚀 Server running on port 5000`

If you see `❌ MongoDB connection error`, check username, password, IP access, and that the URI is in `.env` as `MONGO_URI`.

---

## Option B: MongoDB installed locally

Use this if MongoDB is (or will be) installed on your machine.

### 1. Install MongoDB

- **Windows:**  
  [MongoDB Community Server](https://www.mongodb.com/try/download/community) – download the installer and run it. During setup you can install MongoDB as a service.
- **macOS:**  
  `brew tap mongodb/brew` then `brew install mongodb-community`  
  Start with: `brew services start mongodb-community`
- **Linux (e.g. Ubuntu):**  
  Follow [Install MongoDB Community](https://www.mongodb.com/docs/manual/administration/install-on-linux/) for your distro.

### 2. Confirm MongoDB is running

- **Windows:** Check the “MongoDB Server” service in Services, or run `mongod` from the install directory.
- **macOS/Linux:**  
  `brew services list` or `sudo systemctl status mongod`  
  Default port is `27017`.

### 3. Configure the backend

1. In the backend folder, create `.env` from the example:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and set:
   ```env
   MONGO_URI=mongodb://localhost:27017/mini-amazon
   JWT_SECRET=some-long-random-string-for-jwt
   ```
   `mini-amazon` is the database name; MongoDB will create it on first use.

### 4. Start the backend

```bash
npm start
```

You should see `✅ MongoDB Connected` and `🚀 Server running on port 5000`.

---

## After MongoDB is connected

- The app will create collections automatically when you first create users, products, or orders via the API.
- You can inspect data in:
  - **Atlas:** Database → Browse Collections.
  - **Local:** MongoDB Compass, or `mongosh` (e.g. `mongosh "mongodb://localhost:27017"` then `use mini-amazon` and `db.users.find()`).

## Troubleshooting

| Issue | What to check |
|--------|----------------|
| `MONGO_URI is missing` | `.env` exists in the backend folder and contains `MONGO_URI=...`. |
| `MongoServerError: bad auth` | Correct username and password in `MONGO_URI`; special characters in password URL-encoded. |
| `MongoNetworkError` / timeout | Atlas: Network Access allows your IP (or 0.0.0.0/0 for dev). Local: MongoDB service is running and nothing else is using port 27017. |
| Server exits right after start | Backend exits if it can’t connect to MongoDB. Fix the connection (see above), then run `npm start` again. |

If you want, we can next add a health route that checks MongoDB and returns status for the frontend.
