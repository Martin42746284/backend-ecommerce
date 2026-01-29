import bcrypt from 'bcrypt';
import config from '../config/env.js';

/**
 * Hash un mot de passe avec bcrypt
 * @param {string} password - Le mot de passe en clair
 * @returns {Promise<string>} Le mot de passe hashé
 */
export const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(config.bcrypt.saltRounds);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
  } catch (error) {
    console.error('Error hashing password:', error);
    throw new Error('Failed to hash password');
  }
};

/**
 * Compare un mot de passe en clair avec un hash
 * @param {string} password - Le mot de passe en clair
 * @param {string} hashedPassword - Le hash à comparer
 * @returns {Promise<boolean>} True si le mot de passe correspond
 */
export const comparePassword = async (password, hashedPassword) => {
  try {
    return await bcrypt.compare(password, hashedPassword);
  } catch (error) {
    console.error('Error comparing password:', error);
    throw new Error('Failed to compare password');
  }
};

/**
 * Vérifie la force d'un mot de passe
 * @param {string} password - Le mot de passe à vérifier
 * @returns {Object} Informations sur la force du mot de passe
 */
export const checkPasswordStrength = (password) => {
  const strength = {
    score: 0,
    feedback: [],
    isStrong: false
  };
  
  // Longueur minimale
  if (password.length < 6) {
    strength.feedback.push('Password should be at least 6 characters long');
  } else if (password.length >= 8) {
    strength.score += 1;
  }
  
  // Contient des minuscules
  if (/[a-z]/.test(password)) {
    strength.score += 1;
  } else {
    strength.feedback.push('Add lowercase letters');
  }
  
  // Contient des majuscules
  if (/[A-Z]/.test(password)) {
    strength.score += 1;
  } else {
    strength.feedback.push('Add uppercase letters');
  }
  
  // Contient des chiffres
  if (/\d/.test(password)) {
    strength.score += 1;
  } else {
    strength.feedback.push('Add numbers');
  }
  
  // Contient des caractères spéciaux
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    strength.score += 1;
  } else {
    strength.feedback.push('Add special characters');
  }
  
  // Déterminer si le mot de passe est fort
  strength.isStrong = strength.score >= 3 && password.length >= 8;
  
  if (strength.isStrong) {
    strength.feedback = ['Password is strong'];
  }
  
  return strength;
};

/**
 * Génère un mot de passe aléatoire sécurisé
 * @param {number} length - Longueur du mot de passe (défaut: 12)
 * @returns {string} Un mot de passe aléatoire
 */
export const generateRandomPassword = (length = 12) => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  const allChars = lowercase + uppercase + numbers + symbols;
  let password = '';
  
  // Assurer au moins un caractère de chaque type
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  // Remplir le reste
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  // Mélanger le mot de passe
  return password.split('').sort(() => Math.random() - 0.5).join('');
};
