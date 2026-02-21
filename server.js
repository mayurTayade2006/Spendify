import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { GoogleGenAI } from '@google/genai';
import { User, Transaction, Category } from './models.js';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Disable Mongoose buffering to prevent long timeouts when not connected
  mongoose.set('bufferCommands', false);

  // Middleware to check DB connection
  const checkDb = (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        error: 'Database connection not established. Please check your MONGO_URI environment variable.' 
      });
    }
    next();
  };

  // Initialize Gemini AI
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // Middleware to verify JWT
  const auth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Access denied' });

    try {
      const verified = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      req.user = verified;
      next();
    } catch {
      res.status(400).json({ error: 'Invalid Token' });
    }
  };

  // --- Auth Routes ---
  app.post('/api/auth/register', checkDb, async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const existingUser = await User.findOne({ email });
      if (existingUser) return res.status(400).json({ error: 'Email already exists' });

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = new User({ name, email, password: hashedPassword });
      await user.save();

      const defaultCats = [
        { name: 'Food', color: '#4FD1C5' },
        { name: 'Travel', color: '#F6AD55' },
        { name: 'Bills', color: '#B794F4' },
        { name: 'Entertainment', color: '#F6E05E' },
        { name: 'Shopping', color: '#FC8181' },
        { name: 'Health', color: '#68D391' },
        { name: 'Other', color: '#63B3ED' },
      ];
      await Category.insertMany(defaultCats.map(c => ({ ...c, user: user._id })));

      const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET || 'secret');
      res.json({ token, user: { name: user.name, email: user.email, budget: user.budget } });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/auth/login', checkDb, async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ error: 'Email not found' });

      const validPass = await bcrypt.compare(password, user.password);
      if (!validPass) return res.status(400).json({ error: 'Invalid password' });

      const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET || 'secret');
      res.json({ token, user: { name: user.name, email: user.email, budget: user.budget } });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // --- Data Routes ---
  app.get('/api/data', [auth, checkDb], async (req, res) => {
    try {
      const transactions = await Transaction.find({ user: req.user._id });
      const categories = await Category.find({ user: req.user._id });
      const user = await User.findById(req.user._id);
      
      const formattedTx = transactions.map(t => ({
        id: t._id,
        description: t.description,
        amount: t.amount,
        date: t.date,
        category: t.category,
        type: t.type
      }));

      const formattedCats = categories.map(c => ({
        id: c._id,
        name: c.name,
        color: c.color
      }));

      res.json({ transactions: formattedTx, categories: formattedCats, budget: user.budget });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/transactions', [auth, checkDb], async (req, res) => {
    try {
      const transaction = new Transaction({ ...req.body, user: req.user._id });
      const saved = await transaction.save();
      res.json({ ...saved.toObject(), id: saved._id });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/transactions/:id', [auth, checkDb], async (req, res) => {
    try {
      await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/categories', [auth, checkDb], async (req, res) => {
    try {
      const category = new Category({ ...req.body, user: req.user._id });
      const saved = await category.save();
      res.json({ ...saved.toObject(), id: saved._id });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete('/api/categories/:id', [auth, checkDb], async (req, res) => {
    try {
      await Category.findOneAndDelete({ _id: req.params.id, user: req.user._id });
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/budget', [auth, checkDb], async (req, res) => {
    try {
      const user = await User.findByIdAndUpdate(req.user._id, { budget: req.body.amount }, { new: true });
      res.json({ budget: user.budget });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/insights', [auth, checkDb], async (req, res) => {
    try {
      const { transactions } = req.body;
      const transactionSummary = JSON.stringify(transactions.map(t => ({
        desc: t.description,
        amt: t.amount,
        cat: t.category,
        date: t.date,
        type: t.type
      })));

      const modelId = "gemini-2.5-flash";
      const prompt = `Analyze these financial transactions and provide a brief summary, a specific savings tip, and identify any potentially unusual or high spending.
      
      Transactions Data:
      ${transactionSummary}
      `;

      const response = await ai.models.generateContent({
        model: modelId,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              summary: { type: "STRING" },
              savingsTip: { type: "STRING" },
              unusualSpending: { 
                type: "ARRAY", 
                items: { type: "STRING" }
              }
            },
            required: ["summary", "savingsTip", "unusualSpending"]
          }
        }
      });

      let text = response.text || "{}";
      text = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const result = JSON.parse(text);
      res.json(result);
    } catch (err) {
      console.error("Nova AI Error:", err);
      res.status(500).json({ 
        summary: "Could not generate analysis at this time.", 
        savingsTip: "Keep tracking your expenses.", 
        unusualSpending: [] 
      });
    }
  });

  app.post('/api/chat', [auth, checkDb], async (req, res) => {
    try {
      const { message, transactions } = req.body;
      const transactionSummary = JSON.stringify(transactions.slice(-10).map(t => ({
        desc: t.description,
        amt: t.amount,
        cat: t.category,
        date: t.date,
        type: t.type
      })));

      const modelId = "gemini-3-flash-preview";
      const prompt = `You are Nova, a friendly and expert financial advisor. 
      The user is asking: "${message}"
      
      Here are their recent transactions for context:
      ${transactionSummary}
      
      Provide a helpful, concise, and actionable response. If they ask how to save money, give specific advice based on their spending or general best practices. Keep it encouraging.`;

      const response = await ai.models.generateContent({
        model: modelId,
        contents: prompt,
      });

      res.json({ text: response.text });
    } catch (err) {
      console.error("Nova Chat Error:", err);
      res.status(500).json({ text: "I'm sorry, I'm having trouble connecting right now. Let's try again in a moment!" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const MONGO_URI = process.env.MONGO_URI;
  if (MONGO_URI) {
    if (MONGO_URI.includes('127.0.0.1') || MONGO_URI.includes('localhost')) {
      console.error("\x1b[31m%s\x1b[0m", "ERROR: You are attempting to connect to a local MongoDB instance.");
      console.error("\x1b[33m%s\x1b[0m", "In this environment, you MUST use a remote MongoDB URI (e.g., MongoDB Atlas).");
      console.error("\x1b[33m%s\x1b[0m", "Please update your MONGO_URI environment variable.");
    }
    mongoose.connect(MONGO_URI)
      .then(() => console.log('MongoDB Connected'))
      .catch(err => {
        console.error("\x1b[31m%s\x1b[0m", "MongoDB Connection Error:");
        console.error(err);
        if (err.message.includes('ECONNREFUSED')) {
          console.error("\x1b[33m%s\x1b[0m", "Tip: Ensure your MongoDB server is accessible. If using Atlas, check your IP whitelist.");
        }
      });
  } else {
    console.warn("\x1b[33m%s\x1b[0m", "WARNING: MONGO_URI not defined. The application will run, but database features (Auth, Transactions) will fail.");
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
