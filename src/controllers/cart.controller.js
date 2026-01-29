import * as cartService from '../services/cart.service.js';

export const getCart = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const cart = await cartService.getCartByUserId(userId);
    
    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { product_id, quantity = 1 } = req.body;
    
    const cartItem = await cartService.addToCart(userId, {
      product_id: parseInt(product_id),
      quantity: parseInt(quantity)
    });
    
    res.status(201).json({
      success: true,
      message: 'Product added to cart',
      data: cartItem
    });
  } catch (error) {
    if (error.message === 'Product not found') {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    if (error.message.includes('Insufficient stock')) {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }
    next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { cartId } = req.params;
    const { quantity } = req.body;
    
    const cartItem = await cartService.updateCartItem(
      parseInt(cartId),
      userId,
      parseInt(quantity)
    );
    
    if (!cartItem) {
      return res.status(404).json({
        success: false,
        error: 'Cart item not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Cart updated successfully',
      data: cartItem
    });
  } catch (error) {
    if (error.message.includes('Insufficient stock')) {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }
    next(error);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { cartId } = req.params;
    
    const deleted = await cartService.removeFromCart(parseInt(cartId), userId);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Cart item not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Item removed from cart'
    });
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    await cartService.clearCart(userId);
    
    res.json({
      success: true,
      message: 'Cart cleared successfully'
    });
  } catch (error) {
    next(error);
  }
};
