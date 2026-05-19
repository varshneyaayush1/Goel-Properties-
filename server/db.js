import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const {
  DB_HOST = process.env.MYSQLHOST || 'localhost',
  DB_USER = process.env.MYSQLUSER || 'root',
  DB_PASSWORD = process.env.MYSQLPASSWORD || '',
  DB_PORT = process.env.MYSQLPORT || 3306,
  DB_NAME = process.env.MYSQLDATABASE || 'goel_property',
} = process.env;

let pool;

export async function initDb() {
  // Connect to MySQL server without database first to ensure the database exists
  const connection = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    port: Number(DB_PORT),
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await connection.end();

  // Create the main database pool
  pool = mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    port: Number(DB_PORT),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  // Create tables in MySQL format
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS properties (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      price DECIMAL(15, 2) NOT NULL,
      location VARCHAR(255) NOT NULL,
      sector VARCHAR(50) DEFAULT '',
      property_type VARCHAR(100) NOT NULL DEFAULT 'Flat',
      ownership_type VARCHAR(100) NOT NULL DEFAULT 'Freehold',
      bedrooms INT DEFAULT 0,
      bathrooms INT DEFAULT 0,
      area_sqft DECIMAL(10, 2) DEFAULT 0.00,
      status VARCHAR(50) NOT NULL DEFAULT 'For Sale',
      featured TINYINT NOT NULL DEFAULT 0,
      images TEXT NOT NULL,
      video_url VARCHAR(500) DEFAULT '',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS meta (
      \`key\` VARCHAR(255) PRIMARY KEY,
      \`value\` VARCHAR(255) NOT NULL
    );
  `);
}

export async function syncAdminCredentials(username, password) {
  const hash = bcrypt.hashSync(password, 10);
  const [rows] = await pool.query('SELECT id FROM admin LIMIT 1');
  if (rows.length > 0) {
    await pool.query('UPDATE admin SET username = ?, password_hash = ? WHERE id = ?', [username, hash, rows[0].id]);
  } else {
    await pool.query('INSERT INTO admin (username, password_hash) VALUES (?, ?)', [username, hash]);
  }
}

export async function getAdminByUsername(username) {
  const [rows] = await pool.query('SELECT * FROM admin WHERE username = ?', [username]);
  return rows[0] || null;
}

export async function getAllProperties() {
  const [rows] = await pool.query('SELECT * FROM properties ORDER BY featured DESC, created_at DESC');
  return rows.map(parseProperty);
}

export async function getPropertyById(id) {
  const [rows] = await pool.query('SELECT * FROM properties WHERE id = ?', [id]);
  return rows[0] ? parseProperty(rows[0]) : null;
}

export async function createProperty(data) {
  const [result] = await pool.query(`
    INSERT INTO properties (title, description, price, location, sector, property_type, ownership_type, bedrooms, bathrooms, area_sqft, status, featured, images, video_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    data.title,
    data.description,
    Number(data.price),
    data.location,
    data.sector || '',
    data.property_type || 'Flat',
    data.ownership_type || 'Freehold',
    Number(data.bedrooms || 0),
    Number(data.bathrooms || 0),
    Number(data.area_sqft || 0),
    data.status || 'For Sale',
    data.featured ? 1 : 0,
    JSON.stringify(data.images || []),
    data.video_url || '',
  ]);
  return getPropertyById(result.insertId);
}

export async function updateProperty(id, data) {
  await pool.query(`
    UPDATE properties SET
      title = ?,
      description = ?,
      price = ?,
      location = ?,
      sector = ?,
      property_type = ?,
      ownership_type = ?,
      bedrooms = ?,
      bathrooms = ?,
      area_sqft = ?,
      status = ?,
      featured = ?,
      images = ?,
      video_url = ?
    WHERE id = ?
  `, [
    data.title,
    data.description,
    Number(data.price),
    data.location,
    data.sector || '',
    data.property_type || 'Flat',
    data.ownership_type || 'Freehold',
    Number(data.bedrooms || 0),
    Number(data.bathrooms || 0),
    Number(data.area_sqft || 0),
    data.status || 'For Sale',
    data.featured ? 1 : 0,
    JSON.stringify(data.images || []),
    data.video_url || '',
    id,
  ]);
  return getPropertyById(id);
}

export async function deleteProperty(id) {
  return await pool.query('DELETE FROM properties WHERE id = ?', [id]);
}

function parseProperty(row) {
  return {
    ...row,
    featured: Boolean(row.featured),
    images: typeof row.images === 'string' ? JSON.parse(row.images || '[]') : row.images,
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

export async function migrateContentV3() {
  const [rows] = await pool.query("SELECT value FROM meta WHERE `key` = 'content_version'");
  if (rows[0]?.value === '3') return;

  await pool.query('DELETE FROM properties');
  for (const p of ROHINI_SAMPLES) {
    await createProperty(p);
  }
  await pool.query("INSERT INTO meta (\`key\`, \`value\`) VALUES ('content_version', '3') ON DUPLICATE KEY UPDATE \`value\` = '3'");
}

export async function seedSampleProperties() {
  const [rows] = await pool.query('SELECT COUNT(*) as c FROM properties');
  if (rows[0].c > 0) return;
  for (const p of ROHINI_SAMPLES) {
    await createProperty(p);
  }
  await pool.query("INSERT INTO meta (\`key\`, \`value\`) VALUES ('content_version', '3') ON DUPLICATE KEY UPDATE \`value\` = '3'");
}

export default pool;
