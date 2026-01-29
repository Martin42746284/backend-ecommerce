import * as userModel from '../models/user.model.js';
import * as addressModel from '../models/address.model.js';
import * as orderModel from '../models/order.model.js';
import { hashPassword, comparePassword } from '../utils/hashPassword.js';

export const getUserById = async (userId) => {
  return await userModel.findById(userId);
};

export const updateUser = async (userId, userData) => {
  return await userModel.update(userId, userData);
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  // Récupérer l'utilisateur avec le mot de passe
  const user = await userModel.findById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  // Récupérer le hash du mot de passe actuel
  const userWithPassword = await userModel.findByEmail(user.email);
  
  // Vérifier le mot de passe actuel
  const isCurrentPasswordValid = await comparePassword(currentPassword, userWithPassword.password_hash);
  
  if (!isCurrentPasswordValid) {
    throw new Error('Current password is incorrect');
  }
  
  // Hasher le nouveau mot de passe
  const newPasswordHash = await hashPassword(newPassword);
  
  // Mettre à jour le mot de passe
  await userModel.update(userId, { password_hash: newPasswordHash });
};

export const addAddress = async (userId, addressData) => {
  // Si c'est la première adresse ou si is_default est true, la définir comme par défaut
  const existingAddresses = await addressModel.findByUserId(userId);
  
  if (existingAddresses.length === 0) {
    addressData.is_default = true;
  }
  
  // Si l'adresse doit être définie par défaut, désactiver les autres
  if (addressData.is_default) {
    await addressModel.unsetAllDefaults(userId);
  }
  
  return await addressModel.create(userId, addressData);
};

export const getUserAddresses = async (userId) => {
  return await addressModel.findByUserId(userId);
};

export const getAddressById = async (addressId, userId) => {
  return await addressModel.findById(addressId, userId);
};

export const updateAddress = async (addressId, userId, addressData) => {
  // Vérifier que l'adresse existe et appartient à l'utilisateur
  const address = await addressModel.findById(addressId, userId);
  
  if (!address) {
    return null;
  }
  
  // Si on définit cette adresse comme par défaut, désactiver les autres
  if (addressData.is_default === true) {
    await addressModel.unsetAllDefaults(userId);
  }
  
  return await addressModel.update(addressId, userId, addressData);
};

export const deleteAddress = async (addressId, userId) => {
  const address = await addressModel.findById(addressId, userId);
  
  if (!address) {
    return false;
  }
  
  // Si c'était l'adresse par défaut, définir une autre adresse comme par défaut
  if (address.is_default) {
    const allAddresses = await addressModel.findByUserId(userId);
    
    // S'il y a d'autres adresses, définir la première comme par défaut
    if (allAddresses.length > 1) {
      const nextAddress = allAddresses.find(addr => addr.address_id !== addressId);
      if (nextAddress) {
        await addressModel.update(nextAddress.address_id, userId, { is_default: true });
      }
    }
  }
  
  await addressModel.deleteById(addressId, userId);
  return true;
};

export const setDefaultAddress = async (addressId, userId) => {
  // Vérifier que l'adresse existe et appartient à l'utilisateur
  const address = await addressModel.findById(addressId, userId);
  
  if (!address) {
    return null;
  }
  
  // Désactiver toutes les adresses par défaut
  await addressModel.unsetAllDefaults(userId);
  
  // Définir cette adresse comme par défaut
  return await addressModel.update(addressId, userId, { is_default: true });
};

export const deleteAccount = async (userId, password) => {
  // Vérifier le mot de passe avant de supprimer
  const user = await userModel.findById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  const userWithPassword = await userModel.findByEmail(user.email);
  const isPasswordValid = await comparePassword(password, userWithPassword.password_hash);
  
  if (!isPasswordValid) {
    throw new Error('Invalid password');
  }
  
  // Supprimer l'utilisateur (cascade supprimera les adresses, commandes, etc.)
  await userModel.deleteById(userId);
};

export const getOrderHistory = async (userId, pagination) => {
  return await orderModel.findByUserId(userId, pagination);
};
