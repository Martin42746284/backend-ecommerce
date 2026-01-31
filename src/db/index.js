import pkg from 'pg';
import dbConfig from '../config/database.js';

const { Pool } = pkg;

// Créer le pool de connexions
const pool = new Pool(dbConfig);

/**
 * Exécute une requête SQL avec gestion du client
 */
export const query = async (text, params) => {
  const client = await pool.connect();
  try {
    console.log('🔄 Client acquired from pool');
    const res = await client.query(text, params);
    return res;
  } finally {
    client.release();
    console.log('🔄 Client released to pool');
  }
};

/**
 * Teste la connexion à la base de données
 */
export const testConnection = async () => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW() as now');
    console.log('✅ New client connected to PostgreSQL database');
    console.log('📅 Server time:', result.rows[0].now);
    client.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection test failed:', error.message);
    return false;
  }
};

/**
 * Obtient un client pour des transactions multi-requêtes
 */
export const getClient = async () => {
  return await pool.connect();
};

/**
 * Ferme le pool de connexions
 */
export const closePool = async () => {
  await pool.end();
  console.log('✅ Database pool closed');
};

// Export par défaut pour compatibilité
export default {
  query,
  testConnection,
  getClient,
  closePool
};