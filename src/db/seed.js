import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';
import db from './index.js';  // IMPORTANT: une seule source de vérité

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SEEDS_DIR = path.join(__dirname, 'seeds');

const generatePasswordHash = async () => {
  return bcrypt.hash('password123', 10);
};

const runSeeds = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // 1. tester la connexion (si échec => "Database configuration error")
    const ok = await db.testConnection();
    if (!ok) {
      console.error('❌ Database configuration error');
      process.exit(1);
    }

    const passwordHash = await generatePasswordHash();
    console.log('🔐 Password hash generated for test users\n');

    const seedFiles = [
      'categories.sql',
      'products.sql',
      'users.sql',
      'addresses.sql'
    ];

    console.log(`📋 Found ${seedFiles.length} seed file(s)\n`);

    for (const file of seedFiles) {
      const filePath = path.join(SEEDS_DIR, file);

      if (!fs.existsSync(filePath)) {
        console.log(`⚠️  Seed file ${file} not found, skipping...\n`);
        continue;
      }

      let sql = fs.readFileSync(filePath, 'utf8');

      if (file === 'users.sql') {
        sql = sql.replace(/\$2b\$10\$YourHashedPasswordHere/g, passwordHash);
      }

      console.log(`⏳ Running seed: ${file}`);

      try {
        await db.query(sql);
        console.log(`✅ Seed ${file} completed successfully\n`);
      } catch (error) {
        console.error(`❌ Seed ${file} failed:`, error.message);
      }
    }

    const stats = await db.query(`
      SELECT 
        (SELECT COUNT(*) FROM ecommerce.users) as total_users,
        (SELECT COUNT(*) FROM ecommerce.categories) as total_categories,
        (SELECT COUNT(*) FROM ecommerce.products) as total_products,
        (SELECT COUNT(*) FROM ecommerce.addresses) as total_addresses
    `);

    console.log('📊 Database Statistics:\n');
    console.log('Users:', stats.rows[0].total_users);
    console.log('Categories:', stats.rows[0].total_categories);
    console.log('Products:', stats.rows[0].total_products);
    console.log('Addresses:', stats.rows[0].total_addresses);

    console.log('\n🎉 All seeds completed successfully!');
    console.log('\n🔑 Test credentials:');
    console.log('   Admin: admin@ecommerce.com / password123');
    console.log('   User:  john.doe@email.com / password123');
  } catch (error) {
    console.error('❌ Seeding process failed:', error);
  } finally {
    await db.closePool();
  }
};

runSeeds();