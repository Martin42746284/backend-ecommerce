import app from './src/app.js';
import dotenv from 'dotenv';
import db from './src/db/index.js';

// Charger les variables d'environnement
dotenv.config();

const PORT = process.env.PORT || 5000;

/**
 * Démarre le serveur
 */
const startServer = async () => {
  try {
    // Tester la connexion à la base de données
    console.log('🔌 Connecting to database...');
    const isConnected = await db.testConnection();
    
    if (!isConnected) {
      console.error('❌ Failed to connect to database');
      process.exit(1);
    }
    
    // Démarrer le serveur Express
    const server = app.listen(PORT, () => {
      console.log('\n' + '='.repeat(50));
      console.log('🚀 E-commerce Backend Server Started Successfully!');
      console.log('='.repeat(50));
      console.log(`📍 Server running on: http://localhost:${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
      const dbLabel = process.env.DATABASE_URL?.split('/').pop();
      console.log(`🗄️  Database_name : ${dbLabel}`);
      console.log('='.repeat(50));
      console.log('\n📚 Available endpoints:');
      console.log(`   - Health check:  GET  http://localhost:${PORT}/health`);
      console.log(`   - API info:      GET  http://localhost:${PORT}/api/info`);
      console.log(`   - Auth:          POST http://localhost:${PORT}/api/auth/login`);
      console.log(`   - Products:      GET  http://localhost:${PORT}/api/products`);
      console.log(`   - Categories:    GET  http://localhost:${PORT}/api/categories`);
      console.log('\n💡 Press Ctrl+C to stop the server\n');
    });
    
    // Gestion de l'arrêt gracieux
    const gracefulShutdown = async (signal) => {
      console.log(`\n\n${signal} received. Shutting down gracefully...`);
      
      // Arrêter d'accepter de nouvelles connexions
      server.close(async () => {
        console.log('✅ HTTP server closed');
        
        // Fermer le pool de connexions à la base de données
        try {
          await db.closePool();
          console.log('✅ Database connections closed');
          console.log('👋 Server stopped successfully');
          process.exit(0);
        } catch (error) {
          console.error('❌ Error during shutdown:', error);
          process.exit(1);
        }
      });
      
      // Si l'arrêt prend trop de temps, forcer l'arrêt
      setTimeout(() => {
        console.error('⚠️  Forcing shutdown after timeout...');
        process.exit(1);
      }, 10000); // 10 secondes
    };
    
    // Écouter les signaux d'arrêt
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    
    // Gestion des erreurs non capturées
    process.on('unhandledRejection', (reason, promise) => {
      console.error('❌ Unhandled Rejection at:', promise);
      console.error('❌ Reason:', reason);
      // Ne pas arrêter le serveur en développement
      if (process.env.NODE_ENV === 'production') {
        gracefulShutdown('UNHANDLED_REJECTION');
      }
    });
    
    process.on('uncaughtException', (error) => {
      console.error('❌ Uncaught Exception:', error);
      // Arrêter le serveur en cas d'exception non capturée
      gracefulShutdown('UNCAUGHT_EXCEPTION');
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Démarrer le serveur
startServer();