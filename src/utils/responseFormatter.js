/**
 * Formate une réponse de succès
 * @param {*} data - Les données à retourner
 * @param {string} message - Message optionnel
 * @param {Object} meta - Métadonnées optionnelles (pagination, etc.)
 * @returns {Object} Réponse formatée
 */
export const successResponse = (data, message = null, meta = null) => {
  const response = {
    success: true,
    data
  };
  
  if (message) {
    response.message = message;
  }
  
  if (meta) {
    response.meta = meta;
  }
  
  return response;
};

/**
 * Formate une réponse d'erreur
 * @param {string} error - Message d'erreur
 * @param {Array} details - Détails optionnels de l'erreur
 * @returns {Object} Réponse formatée
 */
export const errorResponse = (error, details = null) => {
  const response = {
    success: false,
    error
  };
  
  if (details) {
    response.details = details;
  }
  
  return response;
};

/**
 * Formate une réponse paginée
 * @param {Array} data - Les données à retourner
 * @param {number} page - Page courante
 * @param {number} limit - Nombre d'éléments par page
 * @param {number} total - Nombre total d'éléments
 * @returns {Object} Réponse formatée avec pagination
 */
export const paginatedResponse = (data, page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    success: true,
    data,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total: parseInt(total),
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }
  };
};

/**
 * Formate les métadonnées de pagination
 * @param {number} page - Page courante
 * @param {number} limit - Nombre d'éléments par page
 * @param {number} total - Nombre total d'éléments
 * @returns {Object} Métadonnées de pagination
 */
export const formatPagination = (page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    page: parseInt(page),
    limit: parseInt(limit),
    total: parseInt(total),
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
    nextPage: page < totalPages ? page + 1 : null,
    prevPage: page > 1 ? page - 1 : null
  };
};

/**
 * Sanitize les données sensibles d'un objet utilisateur
 * @param {Object} user - Objet utilisateur
 * @returns {Object} Utilisateur sans données sensibles
 */
export const sanitizeUser = (user) => {
  if (!user) return null;
  
  const { password_hash, ...sanitizedUser } = user;
  return sanitizedUser;
};

/**
 * Formate un montant en devise
 * @param {number} amount - Montant à formatter
 * @param {string} currency - Code de devise (défaut: USD)
 * @param {string} locale - Locale pour le formatage (défaut: en-US)
 * @returns {string} Montant formaté
 */
export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency
  }).format(amount);
};

/**
 * Formate une date
 * @param {Date|string} date - Date à formatter
 * @param {string} locale - Locale pour le formatage (défaut: en-US)
 * @returns {string} Date formatée
 */
export const formatDate = (date, locale = 'en-US') => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
};

/**
 * Limite la longueur d'une chaîne et ajoute "..."
 * @param {string} str - Chaîne à tronquer
 * @param {number} maxLength - Longueur maximale
 * @returns {string} Chaîne tronquée
 */
export const truncateString = (str, maxLength = 100) => {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  
  return str.substring(0, maxLength - 3) + '...';
};

/**
 * Convertit un objet en query string
 * @param {Object} params - Paramètres à convertir
 * @returns {string} Query string
 */
export const objectToQueryString = (params) => {
  return Object.keys(params)
    .filter(key => params[key] !== undefined && params[key] !== null)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
};

/**
 * Capitalise la première lettre d'une chaîne
 * @param {string} str - Chaîne à capitaliser
 * @returns {string} Chaîne capitalisée
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Génère un slug à partir d'une chaîne
 * @param {string} str - Chaîne à convertir en slug
 * @returns {string} Slug généré
 */
export const generateSlug = (str) => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
