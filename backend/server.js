const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware to parse incoming JSON payloads and allow cross-origin requests
app.use(cors());
app.use(express.json());

// =========================================================================
// 1. DATABASE CONNECTION
// =========================================================================
// 🚀 Your explicit shard connection string that successfully bypassed the DNS network block
const MONGO_URI = "mongodb://rahulkottani_db_user:Rahuldb087@cluster0-shard-00-00.bipdxai.mongodb.net:27017,cluster0-shard-00-01.bipdxai.mongodb.net:27017,cluster0-shard-00-02.bipdxai.mongodb.net:27017/portfolio?ssl=true&replicaSet=atlas-xxxxxx-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log('🍃 Connected to MongoDB Atlas successfully!'))
  .catch((error) => console.error('❌ Database connection error:', error));

// =========================================================================
// 2. MONGOOSE SCHEMA & MODEL FOR OUTSIDER QUERIES
// =========================================================================
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, default: "General Inquiry" },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now } 
});

const Message = mongoose.model('Message', messageSchema);

// =========================================================================
// 3. API ROUTES
// =========================================================================

// Test Route to check if the server is healthy
app.get('/', (req, res) => {
  res.send('🚀 Server running smoothly!');
});

// The POST Route: Receives contact forms from outsiders and dumps them straight into Atlas
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Simple validation barrier
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing fields! Please provide name, email, and message." });
    }

    // Instantiating and preserving the new query document
    const newQuery = new Message({ name, email, subject, message });
    await newQuery.save();

    res.status(201).json({ success: true, message: "Your query was stored securely in MongoDB Atlas!" });
  } catch (error) {
    console.error("Failed to store user message:", error);
    res.status(500).json({ error: "Internal server error. Couldn't save the message." });
  }
});

// =========================================================================
// 4. START SERVER
// =========================================================================
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});