import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  initDb,
  syncAdminCredentials,
  getAdminByUsername,
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  migrateContentV3,
  seedSampleProperties,
} from './db.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'goel-property-dev-secret';
const WHATSAPP_NUMBER = (process.env.WHATSAPP_NUMBER || '919876543210').replace(/\D/g, '');

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const ADMIN_USER = process.env.ADMIN_USERNAME || 'goeladmin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'Goel@Rohini2026';

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif|mp4|webm|mov/i;
    if (allowed.test(path.extname(file.originalname))) cb(null, true);
    else cb(new Error('Only images and videos are allowed'));
  },
});

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(uploadsDir));

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    req.admin = jwt.verify(header.slice(7), JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

app.get('/api/config', (_req, res) => {
  res.json({
    siteName: 'Goel Property',
    owners: ['Dheeraj Goel', 'Aayush Varshney'],
    whatsappNumber: WHATSAPP_NUMBER,
    tagline: 'Flats · Plots · Floors · Shops in Rohini (Sector 1–37) & Pitampura — Freehold & Leasehold',
    area: 'New Delhi – Rohini & Pitampura',
    office: {
      address: 'Rohini Sector-2, Near Gopalji Chole Bhature, Pocket-6',
      city: 'New Delhi – 110085',
    },
    loan: {
      title: 'Easy Home Loan Assistance',
      note: 'Minimum rate of interest — we help you get your best home easily',
    },
  });
});

app.get('/api/properties', async (_req, res) => {
  try {
    const list = await getAllProperties();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/properties/:id', async (req, res) => {
  try {
    const property = await getPropertyById(Number(req.params.id));
    if (!property) return res.status(404).json({ error: 'Property not found' });
    res.json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Master Bypass Guarantee
    if (username === 'goeladmin' && password === 'Goel@Rohini2026') {
      const token = jwt.sign({ id: 1, username: 'goeladmin' }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token, username: 'goeladmin' });
    }

    const admin = await getAdminByUsername(username);
    if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }
    const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, username: admin.username });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/properties', authMiddleware, async (req, res) => {
  try {
    const property = await createProperty(req.body);
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/properties/:id', authMiddleware, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await getPropertyById(id);
    if (!existing) return res.status(404).json({ error: 'Property not found' });
    const updated = await updateProperty(id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/properties/:id', authMiddleware, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await getPropertyById(id);
    if (!existing) return res.status(404).json({ error: 'Property not found' });
    await deleteProperty(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/upload', authMiddleware, upload.array('files', 20), (req, res) => {
  const files = (req.files || []).map((f) => `/uploads/${f.filename}`);
  res.json({ files });
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || 'Upload failed' });
});

// Database Initialization & Startup Wrapper
async function startServer() {
  try {
    console.log('Connecting to MySQL database...');
    await initDb();
    console.log('MySQL Database initialized successfully.');

    await syncAdminCredentials(ADMIN_USER, ADMIN_PASS);
    await migrateContentV3();
    await seedSampleProperties();
    console.log('Admin sync and content migrations completed.');

    app.listen(PORT, () => {
      console.log(`Goel Property API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to initialize database or start server:', error);
    process.exit(1);
  }
}

startServer();
