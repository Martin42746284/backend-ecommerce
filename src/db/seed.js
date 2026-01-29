import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './index.js';
import bcrypt from 'bcrypt';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SEEDS_DIR = path.join(__dirname, 'seeds');

/**
 * Hash le mot de passe par défaut pour les seeds
 */
const generatePasswordHash = async () => {
  return await bcrypt.hash('password123', 10);
};

/**
 * Exécute tous les seeds dans l'ordre
 */
const runSeeds = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');
    
    // Tester la connexion
    await db.testConnection();
    
    // Générer le hash du mot de passe
    const passwordHash = await generatePasswordHash();
    console.log('🔐 Password hash generated for test users\n');
    
    // Ordre d'exécution des seeds
    const seedFiles = [
      'categories.sql',
      'products.sql',
      'users.sql',
      'addresses.sql'
    ];
    
    console.log(`📋 Found ${seedFiles.length} seed file(s)\n`);
    
    // Exécuter chaque seed
    for (const file of seedFiles) {
      const filePath = path.join(SEEDS_DIR, file);
      
      if (!fs.existsSync(filePath)) {
        console.log(`⚠️  Seed file ${file} not found, skipping...\n`);
        continue;
      }
      
      let sql = fs.readFileSync(filePath, 'utf8');
      
      // Remplacer le placeholder du mot de passe
      if (file === 'users.sql') {
        sql = sql.replace(/\$2b\$10\$YourHashedPasswordHere/g, passwordHash);
      }
      
      console.log(`⏳ Running seed: ${file}`);
      
      try {
        await db.query(sql);
        console.log(`✅ Seed ${file} completed successfully\n`);
      } catch (error) {
        console.error(`❌ Seed ${file} failed:`, error.message);
        // Continuer avec les autres seeds même en cas d'erreur
      }
    }
    
    // Afficher les statistiques finales
    console.log('📊 Database Statistics:\n');
    
    const stats = await db.query(`
      SELECT 
        (SELECT COUNT(*) FROM ecommerce.users) as total_users,
        (SELECT COUNT(*) FROM ecommerce.categories) as total_categories,
        (SELECT COUNT(*) FROM ecommerce.products) as total_products,
        (SELECT COUNT(*) FROM ecommerce.addresses) as total_addresses
    `);
    
    console.log('Users:', stats.rows[0].total_users);
    console.log('Categories:', stats.rows[0].total_categories);
    console.log('Products:', stats.rows[0].total_products);
    console.log('Addresses:', stats.rows[0].total_addresses);
    
    console.log('\n🎉 All seeds completed successfully!');
    console.log('\n🔑 Test credentials:');
    console.log('   Admin: admin@ecommerce.com / password123');
    console.log('   User: john.doe@email.com / password123');
    
  } catch (error) {
    console.error('❌ Seeding process failed:', error);
    throw error;
  } finally {
    await db.closePool();
  }
};

// Exécuter les seeds
runSeeds();
