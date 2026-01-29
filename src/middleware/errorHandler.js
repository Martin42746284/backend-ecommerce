const errorHandler = (err, req, res, next) => {
  console.error('Error:', {
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    url: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString()
  });
  
  // Erreurs PostgreSQL
  if (err.code) {
    switch (err.code) {
      case '23505': // Violation de contrainte unique
        return res.status(409).json({
          success: false,
          error: 'Resource already exists',
          details: process.env.NODE_ENV === 'development' ? err.detail : undefined
        });
      
      case '23503': // Violation de clé étrangère
        return res.status(400).json({
          success: false,
          error: 'Invalid reference to related resource',
          details: process.env.NODE_ENV === 'development' ? err.detail : undefined
        });
      
      case '23502': // Violation de contrainte NOT NULL
        return res.status(400).json({
          success: false,
          error: 'Required field is missing',
          details: process.env.NODE_ENV === 'development' ? err.detail : undefined
        });
      
      case '22P02': // Erreur de format de données
        return res.status(400).json({
          success: false,
          error: 'Invalid data format',
          details: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
      
      case '42P01': // Table non définie
        return res.status(500).json({
          success: false,
          error: 'Database configuration error'
        });
      
      case '42703': // Colonne non définie
        return res.status(500).json({
          success: false,
          error: 'Database schema error'
        });
      
      default:
        return res.status(500).json({
          success: false,
          error: 'Database error occurred',
          code: process.env.NODE_ENV === 'development' ? err.code : undefined
        });
    }
  }
  
  // Erreurs de validation métier
  if (err.message) {
    const businessErrors = {
      'Email already exists': 409,
      'Invalid credentials': 401,
      'User not found': 404,
      'Product not found': 404,
      'Category not found': 404,
      'Order not found': 404,
      'Address not found': 404,
      'Cart is empty': 400,
      'Insufficient stock': 400,
      'Cannot cancel order': 400,
      'Cannot delete category with products': 400,
      'Current password is incorrect': 401,
      'Invalid password': 401
    };
    
    for (const [message, statusCode] of Object.entries(businessErrors)) {
      if (err.message.includes(message)) {
        return res.status(statusCode).json({
          success: false,
          error: err.message
        });
      }
    }
  }
  
  // Erreurs JWT (ne devraient pas arriver ici normalement)
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      error: 'Invalid authentication token'
    });
  }
  
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      error: 'Authentication token has expired'
    });
  }
  
  // Erreur par défaut
  const statusCode = err.status || err.statusCode || 500;
  
  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      details: err
    })
  });
};

export default errorHandler;
