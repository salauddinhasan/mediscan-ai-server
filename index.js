const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { MongoClient, ServerApiVersion } = require("mongodb");

const app = express();
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

// MongoDB Connection
const uri = process.env.MONGODB_URL;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// Collections (global scope এ রাখবো)
let usersCollection;
let recordsCollection;
let auditLogsCollection;

async function run() {
  try {
    await client.connect();
    console.log("✅ MongoDB Connected Successfully!");

    // Initialize Collections
    const db = client.db("mediscan-ai");
    usersCollection = db.collection("users");
    recordsCollection = db.collection("medicalrecords");
    auditLogsCollection = db.collection("auditlogs");

    await client.db("admin").command({ ping: 1 });
    console.log("✅ Pinged MongoDB. Connection OK!");
  } catch (error) {
    console.error(" MongoDB Connection Error:", error);
  }
  // client.close() সরিয়ে ফেলেছি ✅
}
run().catch(console.dir);

// Routes
app.get("/", (req, res) => {
  res.json({ message: "MediScan AI Server is Running!", status: "OK" });
});

// Start Server
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
