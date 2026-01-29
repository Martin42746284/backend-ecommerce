import pkg from 'pg';
const { Pool } = pkg;
import { dbConfig } from '../config/database.js';

// Créer le pool de connexions PostgreSQL
const pool = new Pool(dbConfig);

// ===== Event Handlers =====

// Événement lors de la connexion d'un client
pool.on('connect', (client) => {
  console.log('✅ New client connected to PostgreSQL database');
});

// Événement lors d'une erreur sur un client inactif
pool.on('error', (err, client) => {
  console.error('❌ Unexpected error on idle PostgreSQL client:', err);
  // Ne pas quitter l'application, juste logger l'erreur
});

// Événement lors de l'acquisition d'un client du pool
pool.on('acquire', (client) => {
  console.log('🔄 Client acquired from pool');
});

// Événement lors de la libération d'un client
pool.on('remove', (client) => {
  console.log('🔚 Client removed from pool');
});

// ===== Query Function avec logging =====

/**
 * Exécute une requête SQL
 * @param {string} text - La requête SQL
 * @param {Array} params - Les paramètres de la requête
 * @returns {Promise} Résultat de la requête
 */
export const query = async (text, params) => {
  const start = Date.now();
  
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    
    // Log en développement
    if (process.env.NODE_ENV === 'development') {
      console.log('📝 Executed query:', {
        text: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
        duration: `${duration}ms`,
        rows: result.rowCount
      });
    }
    
    return result;
  } catch (error) {
    console.error('❌ Query error:', {
      text: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
      error: error.message,
      code: error.code
    });
    throw error;
  }
};

// ===== Transaction Support =====

/**
 * Obtient un client du pool pour les transactions
 * @returns {Promise<Object>} Client avec méthodes query et release
 */
export const getClient = async () => {
  const client = await pool.connect();
  
  // Bind des méthodes
  const query = client.query.bind(client);
  const release = client.release.bind(client);
  
  // Timeout pour détecter les clients non libérés
  const timeout = setTimeout(() => {
    console.error('⚠️ A client has been checked out for more than 5 seconds!');
    console.error('⚠️ This might indicate a missing release() call');
  }, 5000);
  
  // Override release pour clear le timeout
  client.release = () => {
    clearTimeout(timeout);
    release();
  };
  
  return client;
};

// ===== Helper Functions =====

/**
 * Teste la connexion à la base de données
 * @returns {Promise<boolean>} True si la connexion réussit
 */
export const testConnection = async () => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Database connection test successful');
    console.log('📅 Server time:', result.rows[0].now);
    return true;
  } catch (error) {
    console.error('❌ Database connection test failed:', error.message);
    return false;
  }
};

/**
 * Ferme toutes les connexions du pool
 * @returns {Promise<void>}
 */
export const closePool = async () => {
  try {
    await pool.end();
    console.log('👋 Database pool closed successfully');
  } catch (error) {
    console.error('❌ Error closing database pool:', error.message);
    throw error;
  }
};

/**
 * Obtient les statistiques du pool
 * @returns {Object} Statistiques du pool
 */
export const getPoolStats = () => {
  return {
    totalCount: pool.totalCount,
    idleCount: pool.idleCount,
    waitingCount: pool.waitingCount
  };
};

/**
 * Execute une transaction
 * @param {Function} callback - Fonction à exécuter dans la transaction
 * @returns {Promise<*>} Résultat de la transaction
 */
export const transaction = async (callback) => {
  const client = await getClient();
  
  try {
    await client.query('BEGIN');
    console.log('🔄 Transaction started');
    
    const result = await callback(client);
    
    await client.query('COMMIT');
    console.log('✅ Transaction committed');
    
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Transaction rolled back:', error.message);
    throw error;
  } finally {
    client.release();
  }
};

// ===== Graceful Shutdown =====

/**
 * Gère l'arrêt propre de l'application
 */
const gracefulShutdown = async (signal) => {
  console.log(`\n${signal} received. Starting graceful shutdown...`);
  
  try {
    await closePool();
    console.log('✅ Graceful shutdown completed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during shutdown:', error.message);
    process.exit(1);
  }
};

// Écouter les signaux de terminaison
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// ===== Export par défaut =====

export default {
  query,
  getClient,
  pool,
  testConnection,
  closePool,
  getPoolStats,
  transaction
};
