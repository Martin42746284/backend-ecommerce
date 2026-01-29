import * as userModel from '../models/user.model.js';
import { hashPassword, comparePassword } from '../utils/hashPassword.js';
import { generateToken } from '../utils/jwt.js';

export const register = async (userData) => {
  const { email, password, first_name, last_name } = userData;
  
  // Vérifier si l'email existe déjà
  const emailExists = await userModel.emailExists(email);
  if (emailExists) {
    throw new Error('Email already exists');
  }
  
  // Hasher le mot de passe
  const password_hash = await hashPassword(password);
  
  // Créer l'utilisateur
  const user = await userModel.create({
    email,
    password_hash,
    first_name,
    last_name
  });
  
  // Générer le token JWT
  const token = generateToken({
    userId: user.user_id,
    email: user.email,
    role: 'user'
  });
  
  return {
    user: {
      user_id: user.user_id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      created_at: user.created_at
    },
    token
  };
};

export const login = async (email, password) => {
  // Trouver l'utilisateur par email
  const user = await userModel.findByEmail(email);
  
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  // Vérifier le mot de passe
  const isPasswordValid = await comparePassword(password, user.password_hash);
  
  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }
  
  // Générer le token JWT
  const token = generateToken({
    userId: user.user_id,
    email: user.email,
    role: user.role || 'user'
  });
  
  return {
    user: {
      user_id: user.user_id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      role: user.role,
      created_at: user.created_at
    },
    token
  };
};

export const getUserProfile = async (userId) => {
  const user = await userModel.findById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
};
