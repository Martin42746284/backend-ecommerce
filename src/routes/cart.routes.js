import express from 'express';
import * as cartController from '../controllers/cart.controller.js';
import { authenticate } from '../middleware/auth.js';
import { 
  validateAddToCart, 
  validateUpdateCart 
} from '../middleware/validation.js';

const router = express.Router();

// Toutes les routes du panier nécessitent une authentification
router.use(authenticate);

// Récupérer le panier de l'utilisateur
router.get('/', cartController.getCart);

// Ajouter un produit au panier
router.post('/', validateAddToCart, cartController.addToCart);

// Mettre à jour la quantité d'un item du panier
router.put('/:cartId', validateUpdateCart, cartController.updateCartItem);

// Supprimer un item du panier
router.delete('/:cartId', cartController.removeFromCart);

// Vider le panier
router.delete('/', cartController.clearCart);

export default router;
