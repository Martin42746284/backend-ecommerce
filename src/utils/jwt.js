import jwt from 'jsonwebtoken';
import config from '../config/env.js';

/**
 * Génère un token JWT
 * @param {Object} payload - Les données à encoder dans le token
 * @param {string} payload.userId - ID de l'utilisateur
 * @param {string} payload.email - Email de l'utilisateur
 * @param {string} payload.role - Rôle de l'utilisateur
 * @returns {string} Token JWT signé
 */
export const generateToken = (payload) => {
  const { userId, email, role } = payload;
  
  return jwt.sign(
    {
      userId,
      email,
      role: role || 'user'
    },
    config.jwt.secret,
    {
      expiresIn: config.jwt.expiresIn,
      issuer: 'ecommerce-api',
      audience: 'ecommerce-client'
    }
  );
};

/**
 * Génère un refresh token JWT
 * @param {Object} payload - Les données à encoder dans le token
 * @returns {string} Refresh token JWT signé
 */
export const generateRefreshToken = (payload) => {
  const { userId, email } = payload;
  
  return jwt.sign(
    {
      userId,
      email,
      type: 'refresh'
    },
    config.jwt.secret,
    {
      expiresIn: config.jwt.refreshExpiresIn,
      issuer: 'ecommerce-api',
      audience: 'ecommerce-client'
    }
  );
};

/**
 * Vérifie et décode un token JWT
 * @param {string} token - Le token à vérifier
 * @returns {Object} Les données décodées du token
 * @throws {Error} Si le token est invalide ou expiré
 */
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret, {
      issuer: 'ecommerce-api',
      audience: 'ecommerce-client'
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Décode un token sans vérification (utile pour debug)
 * @param {string} token - Le token à décoder
 * @returns {Object} Les données décodées
 */
export const decodeToken = (token) => {
  return jwt.decode(token);
};

/**
 * Extrait le token de l'en-tête Authorization
 * @param {string} authHeader - L'en-tête Authorization
 * @returns {string|null} Le token extrait ou null
 */
export const extractToken = (authHeader) => {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  return authHeader.split(' ')[1];
};

/**
 * Vérifie si un token est expiré
 * @param {string} token - Le token à vérifier
 * @returns {boolean} True si le token est expiré
 */
export const isTokenExpired = (token) => {
  try {
    const decoded = jwt.decode(token);
    
    if (!decoded || !decoded.exp) {
      return true;
    }
    
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  } catch (error) {
    return true;
  }
};
