import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, 'goel-property.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    location TEXT NOT NULL,
    sector TEXT DEFAULT '',
    property_type TEXT NOT NULL DEFAULT 'Flat',
    ownership_type TEXT NOT NULL DEFAULT 'Freehold',
    bedrooms INTEGER DEFAULT 0,
    bathrooms INTEGER DEFAULT 0,
    area_sqft REAL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'For Sale',
    featured INTEGER NOT NULL DEFAULT 0,
    images TEXT NOT NULL DEFAULT '[]',
    video_url TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

try {
  db.prepare('ALTER TABLE properties ADD COLUMN sector TEXT DEFAULT ""').run();
} catch {
  /* exists */
}
try {
  db.prepare('ALTER TABLE properties ADD COLUMN ownership_type TEXT DEFAULT "Freehold"').run();
} catch {
  /* exists */
}

export function syncAdminCredentials(username, password) {
  const hash = bcrypt.hashSync(password, 10);
  const row = db.prepare('SELECT id FROM admin LIMIT 1').get();
  if (row) {
    db.prepare('UPDATE admin SET username = ?, password_hash = ? WHERE id = ?').run(username, hash, row.id);
  } else {
    db.prepare('INSERT INTO admin (username, password_hash) VALUES (?, ?)').run(username, hash);
  }
}

export function getAdminByUsername(username) {
  return db.prepare('SELECT * FROM admin WHERE username = ?').get(username);
}

export function getAllProperties() {
  return db.prepare('SELECT * FROM properties ORDER BY featured DESC, created_at DESC').all().map(parseProperty);
}

export function getPropertyById(id) {
  const row = db.prepare('SELECT * FROM properties WHERE id = ?').get(id);
  return row ? parseProperty(row) : null;
}

export function createProperty(data) {
  const stmt = db.prepare(`
    INSERT INTO properties (title, description, price, location, sector, property_type, ownership_type, bedrooms, bathrooms, area_sqft, status, featured, images, video_url)
    VALUES (@title, @description, @price, @location, @sector, @property_type, @ownership_type, @bedrooms, @bathrooms, @area_sqft, @status, @featured, @images, @video_url)
  `);
  const result = stmt.run({
    ...data,
    sector: data.sector || '',
    ownership_type: data.ownership_type || 'Freehold',
    images: JSON.stringify(data.images || []),
    featured: data.featured ? 1 : 0,
  });
  return getPropertyById(result.lastInsertRowid);
}

export function updateProperty(id, data) {
  const stmt = db.prepare(`
    UPDATE properties SET
      title = @title,
      description = @description,
      price = @price,
      location = @location,
      sector = @sector,
      property_type = @property_type,
      ownership_type = @ownership_type,
      bedrooms = @bedrooms,
      bathrooms = @bathrooms,
      area_sqft = @area_sqft,
      status = @status,
      featured = @featured,
      images = @images,
      video_url = @video_url,
      updated_at = datetime('now')
    WHERE id = @id
  `);
  stmt.run({
    id,
    ...data,
    sector: data.sector || '',
    ownership_type: data.ownership_type || 'Freehold',
    images: JSON.stringify(data.images || []),
    featured: data.featured ? 1 : 0,
  });
  return getPropertyById(id);
}

export function deleteProperty(id) {
  return db.prepare('DELETE FROM properties WHERE id = ?').run(id);
}

function parseProperty(row) {
  return {
    ...row,
    featured: Boolean(row.featured),
    images: JSON.parse(row.images || '[]'),
    price: Number(row.price),
    bedrooms: Number(row.bedrooms),
    bathrooms: Number(row.bathrooms),
    area_sqft: Number(row.area_sqft),
    sector: row.sector || '',
    ownership_type: row.ownership_type || 'Freehold',
  };
}

const ROHINI_SAMPLES = [
  {
    title: '3BHK Freehold Flat – Fair Deal',
    description: 'Spacious freehold 3BHK with sun-facing rooms, modular kitchen, lift, and covered parking. Clear title, registry-ready. Best price in Sector-7.',
    price: 9200000,
    location: 'Rohini, New Delhi',
    sector: '7',
    property_type: 'Flat',
    ownership_type: 'Freehold',
    bedrooms: 3,
    bathrooms: 2,
    area_sqft: 1350,
    status: 'For Sale',
    featured: 1,
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'],
    video_url: '',
  },
  {
    title: '2BHK Leasehold Flat – For Rent',
    description: 'Well-maintained leasehold 2BHK available on rent. Near metro, furnished option possible. Ideal for families — fair monthly rent, easy agreement.',
    price: 22000,
    location: 'Rohini, New Delhi',
    sector: '5',
    property_type: 'Flat',
    ownership_type: 'Leasehold',
    bedrooms: 2,
    bathrooms: 2,
    area_sqft: 950,
    status: 'For Rent',
    featured: 1,
    images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cd7e?w=1200'],
    video_url: '',
  },
  {
    title: '2BHK Freehold – Sector-11',
    description: 'Park-facing freehold 2BHK near markets. Power backup, society security. Loan assistance at minimum interest rate available.',
    price: 6800000,
    location: 'Rohini, New Delhi',
    sector: '11',
    property_type: 'Flat',
    ownership_type: 'Freehold',
    bedrooms: 2,
    bathrooms: 2,
    area_sqft: 1050,
    status: 'For Sale',
    featured: 1,
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200'],
    video_url: '',
  },
  {
    title: 'Residential Plot – Sector-24',
    description: 'Gated colony plot, 200 sq.yd approx, prime Sector-24 location. Freehold, registry possible. Build your dream home with our guidance.',
    price: 18500000,
    location: 'Rohini, New Delhi',
    sector: '24',
    property_type: 'Plot',
    ownership_type: 'Freehold',
    bedrooms: 0,
    bathrooms: 0,
    area_sqft: 1800,
    status: 'For Sale',
    featured: 1,
    images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200'],
    video_url: '',
  },
  {
    title: 'Builder Floor – Sector-18',
    description: 'Independent builder floor, 3 floors building, full sun light. Freehold, suitable for joint family. Near schools and hospital.',
    price: 11200000,
    location: 'Rohini, New Delhi',
    sector: '18',
    property_type: 'Floor',
    ownership_type: 'Freehold',
    bedrooms: 4,
    bathrooms: 3,
    area_sqft: 2100,
    status: 'For Sale',
    featured: 0,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'],
    video_url: '',
  },
  {
    title: 'Commercial Shop – Sector-9',
    description: 'Ground floor shop on main market road, high footfall. Suitable for retail, clinic, or showroom. Freehold commercial — fair deal.',
    price: 9500000,
    location: 'Rohini, New Delhi',
    sector: '9',
    property_type: 'Commercial Shop',
    ownership_type: 'Freehold',
    bedrooms: 0,
    bathrooms: 1,
    area_sqft: 450,
    status: 'For Sale',
    featured: 0,
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200'],
    video_url: '',
  },
  {
    title: '1BHK Leasehold – For Rent Sector-3',
    description: 'Compact 1BHK leasehold flat on rent. Bachelor / couple friendly. Near Sector-3 main road, public transport available.',
    price: 14000,
    location: 'Rohini, New Delhi',
    sector: '3',
    property_type: 'Flat',
    ownership_type: 'Leasehold',
    bedrooms: 1,
    bathrooms: 1,
    area_sqft: 500,
    status: 'For Rent',
    featured: 0,
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200'],
    video_url: '',
  },
  {
    title: '3BHK Freehold – Sector-16',
    description: 'Corner 3BHK freehold with cross ventilation. Near D-Mart and schools. Registry + loan support from Goel Property office Sector-2.',
    price: 9800000,
    location: 'Rohini, New Delhi',
    sector: '16',
    property_type: 'Flat',
    ownership_type: 'Freehold',
    bedrooms: 3,
    bathrooms: 2,
    area_sqft: 1280,
    status: 'For Sale',
    featured: 0,
    images: ['https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200'],
    video_url: '',
  },
  {
    title: 'Shop for Rent – Sector-7',
    description: 'Commercial shop on rent in busy market. Suitable for grocery, mobile shop, or services. Lease agreement assistance included.',
    price: 45000,
    location: 'Rohini, New Delhi',
    sector: '7',
    property_type: 'Commercial Shop',
    ownership_type: 'Leasehold',
    bedrooms: 0,
    bathrooms: 1,
    area_sqft: 380,
    status: 'For Rent',
    featured: 0,
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200'],
    video_url: '',
  },
  {
    title: '2BHK Freehold – Sector-37',
    description: 'Ready to move 2BHK freehold with lift and park view. Immediate possession. Home loan at competitive rates — ask at our office.',
    price: 7200000,
    location: 'Rohini, New Delhi',
    sector: '37',
    property_type: 'Flat',
    ownership_type: 'Freehold',
    bedrooms: 2,
    bathrooms: 2,
    area_sqft: 1100,
    status: 'For Sale',
    featured: 0,
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'],
    video_url: '',
  },
];

export function migrateContentV3() {
  const version = db.prepare("SELECT value FROM meta WHERE key = 'content_version'").get();
  if (version?.value === '3') return;

  db.prepare('DELETE FROM properties').run();
  for (const p of ROHINI_SAMPLES) createProperty(p);
  db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('content_version', '3')").run();
}

export function seedSampleProperties() {
  const count = db.prepare('SELECT COUNT(*) as c FROM properties').get().c;
  if (count > 0) return;
  for (const p of ROHINI_SAMPLES) createProperty(p);
  db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('content_version', '3')").run();
}

export default db;
