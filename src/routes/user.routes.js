import express from 'express';
import * as userController from '../controllers/user.controller.js';
import { authenticate } from '../middleware/auth.js';
import { 
  validateAddress, 
  validateUpdateProfile,
  validateChangePassword,
  validateId 
} from '../middleware/validation.js';

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(authenticate);

// Routes de profil
router.get('/profile', userController.getProfile);
router.put('/profile', validateUpdateProfile, userController.updateProfile);
router.post('/change-password', validateChangePassword, userController.changePassword);
router.delete('/account', userController.deleteAccount);

// Routes d'adresses
router.get('/addresses', userController.getAddresses);
router.get('/addresses/:addressId', userController.getAddressById);
router.post('/addresses', validateAddress, userController.addAddress);
router.put('/addresses/:addressId', validateAddress, userController.updateAddress);
router.delete('/addresses/:addressId', userController.deleteAddress);
router.patch('/addresses/:addressId/default', userController.setDefaultAddress);

// Historique des commandes
router.get('/orders', userController.getOrderHistory);

export default router;
