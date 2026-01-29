import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MIGRATIONS_DIR = path.join(__dirname, 'migrations');

/**
 * Exécute toutes les migrations dans l'ordre
 */
const runMigrations = async () => {
  try {
    console.log('🚀 Starting database migrations...\n');
    
    // Tester la connexion
    await db.testConnection();
    
    // Lire tous les fichiers de migration
    const files = fs.readdirSync(MIGRATIONS_DIR)
      .filter(file => file.endsWith('.sql'))
      .sort();
    
    if (files.length === 0) {
      console.log('⚠️  No migration files found');
      return;
    }
    
    console.log(`📋 Found ${files.length} migration file(s)\n`);
    
    // Exécuter chaque migration
    for (const file of files) {
      const filePath = path.join(MIGRATIONS_DIR, file);
      const sql = fs.readFileSync(filePath, 'utf8');
      
      console.log(`⏳ Running migration: ${file}`);
      
      try {
        await db.query(sql);
        console.log(`✅ Migration ${file} completed successfully\n`);
      } catch (error) {
        console.error(`❌ Migration ${file} failed:`, error.message);
        throw error;
      }
    }
    
    console.log('🎉 All migrations completed successfully!');
    
  } catch (error) {
    console.error('❌ Migration process failed:', error);
    throw error;
  } finally {
    await db.closePool();
  }
};

// Exécuter les migrations
runMigrations();
