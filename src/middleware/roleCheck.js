export const requireRole = (roles) => {
  // roles peut être une chaîne ou un tableau de rôles
  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }
    
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: `Access denied. Required role: ${allowedRoles.join(' or ')}`
      });
    }
    
    next();
  };
};

export const isUser = requireRole('user');
export const isAdmin = requireRole('admin');
export const isUserOrAdmin = requireRole(['user', 'admin']);

// Vérifier si l'utilisateur accède à ses propres ressources
export const checkOwnership = (req, res, next) => {
  const userId = req.user?.userId;
  const resourceUserId = parseInt(req.params.userId || req.body.user_id);
  
  if (!userId) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required'
    });
  }
  
  // Les admins peuvent accéder à toutes les ressources
  if (req.user.role === 'admin') {
    return next();
  }
  
  // Les utilisateurs ne peuvent accéder qu'à leurs propres ressources
  if (userId !== resourceUserId) {
    return res.status(403).json({
      success: false,
      error: 'Access denied. You can only access your own resources'
    });
  }
  
  next();
};
