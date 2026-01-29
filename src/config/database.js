import dotenv from 'dotenv';

dotenv.config();

export const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  
  // Configuration du pool de connexions
  max: 20, // Nombre maximum de clients dans le pool
  min: 2, // Nombre minimum de clients dans le pool
  idleTimeoutMillis: 30000, // Temps avant fermeture d'une connexion inactive (30s)
  connectionTimeoutMillis: 2000, // Temps max pour établir une connexion (2s)
  
  // Options SSL pour la production
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: false
  } : false
};

// Configuration pour les migrations
export const migrationConfig = {
  migrationsTable: 'migrations',
  migrationsPath: './src/db/migrations'
};

export default dbConfig;
