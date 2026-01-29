import * as cartModel from '../models/cart.model.js';
import * as productModel from '../models/product.model.js';

export const getCartByUserId = async (userId) => {
  return await cartModel.findByUserId(userId);
};

export const addToCart = async (userId, { product_id, quantity }) => {
  // Vérifier que le produit existe
  const product = await productModel.findById(product_id);
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  // Vérifier le stock disponible
  if (product.stock_quantity < quantity) {
    throw new Error(`Insufficient stock. Only ${product.stock_quantity} available`);
  }
  
  // Vérifier si le produit est déjà dans le panier
  const existingCartItem = await cartModel.findByUserAndProduct(userId, product_id);
  
  if (existingCartItem) {
    // Mettre à jour la quantité
    const newQuantity = existingCartItem.quantity + quantity;
    
    // Vérifier le stock pour la nouvelle quantité
    if (product.stock_quantity < newQuantity) {
      throw new Error(`Insufficient stock. Only ${product.stock_quantity} available`);
    }
    
    return await cartModel.updateQuantity(existingCartItem.cart_id, newQuantity);
  } else {
    // Ajouter un nouvel item
    return await cartModel.create(userId, product_id, quantity);
  }
};

export const updateCartItem = async (cartId, userId, quantity) => {
  // Vérifier que l'item du panier existe et appartient à l'utilisateur
  const cartItem = await cartModel.findById(cartId, userId);
  
  if (!cartItem) {
    return null;
  }
  
  // Vérifier le stock
  const product = await productModel.findById(cartItem.product_id);
  
  if (product.stock_quantity < quantity) {
    throw new Error(`Insufficient stock. Only ${product.stock_quantity} available`);
  }
  
  // Si la quantité est 0, supprimer l'item
  if (quantity === 0) {
    await cartModel.deleteById(cartId, userId);
    return null;
  }
  
  return await cartModel.updateQuantity(cartId, quantity);
};

export const removeFromCart = async (cartId, userId) => {
  const cartItem = await cartModel.findById(cartId, userId);
  
  if (!cartItem) {
    return false;
  }
  
  await cartModel.deleteById(cartId, userId);
  return true;
};

export const clearCart = async (userId) => {
  await cartModel.clearByUserId(userId);
};
