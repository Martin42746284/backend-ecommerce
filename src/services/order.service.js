import * as orderModel from '../models/order.model.js';
import * as cartModel from '../models/cart.model.js';
import * as productModel from '../models/product.model.js';
import * as addressModel from '../models/address.model.js';
import { getClient } from '../db/index.js';

export const createOrder = async (userId, addressId) => {
  const client = await getClient();
  
  try {
    await client.query('BEGIN');
    
    // Récupérer le panier
    const cart = await cartModel.findByUserId(userId);
    
    if (!cart.items || cart.items.length === 0) {
      throw new Error('Cart is empty');
    }
    
    // Vérifier l'adresse
    const address = await addressModel.findById(addressId, userId);
    if (!address) {
      throw new Error('Address not found');
    }
    
    // Vérifier le stock pour tous les produits
    for (const item of cart.items) {
      const product = await productModel.findById(item.product_id);
      
      if (product.stock_quantity < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}. Only ${product.stock_quantity} available`);
      }
    }
    
    // Créer la commande
    const order = await orderModel.create({
      user_id: userId,
      address_id: addressId,
      total_amount: cart.total,
      status: 'en attente'
    }, client);
    
    // Créer les items de commande et décrémenter le stock
    const orderItems = cart.items.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      unit_price: item.price
    }));
    
    await orderModel.createOrderItems(order.order_id, orderItems, client);
    
    // Décrémenter le stock pour chaque produit
    for (const item of cart.items) {
      await productModel.updateStock(item.product_id, -item.quantity);
    }
    
    // Vider le panier
    await cartModel.clearByUserId(userId);
    
    await client.query('COMMIT');
    
    // Récupérer la commande complète avec les détails
    return await orderModel.findById(order.order_id);
    
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

export const getUserOrders = async (userId, filters) => {
  return await orderModel.findByUserId(userId, filters);
};

export const getOrderById = async (orderId, userId) => {
  return await orderModel.findById(orderId, userId);
};

export const getAllOrders = async (filters) => {
  return await orderModel.findAll(filters);
};

export const updateOrderStatus = async (orderId, status) => {
  // Vérifier que la commande existe
  const order = await orderModel.findById(orderId);
  
  if (!order) {
    return null;
  }
  
  return await orderModel.updateStatus(orderId, status);
};

export const cancelOrder = async (orderId, userId) => {
  const client = await getClient();
  
  try {
    await client.query('BEGIN');
    
    // Récupérer la commande
    const order = await orderModel.findById(orderId, userId);
    
    if (!order) {
      return null;
    }
    
    // Vérifier que la commande peut être annulée
    if (['expédiée', 'livrée'].includes(order.status)) {
      throw new Error('Cannot cancel order');
    }
    
    // Remettre les produits en stock
    for (const item of order.items) {
      await productModel.updateStock(item.product_id, item.quantity);
    }
    
    // Mettre à jour le statut
    const updatedOrder = await orderModel.updateStatus(orderId, 'annulée');
    
    await client.query('COMMIT');
    
    return updatedOrder;
    
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};
