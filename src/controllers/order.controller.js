import * as orderService from '../services/order.service.js';

export const getUserOrders = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { page = 1, limit = 10, status } = req.query;
    
    const result = await orderService.getUserOrders(userId, {
      page: parseInt(page),
      limit: parseInt(limit),
      status
    });
    
    res.json({
      success: true,
      data: result.orders,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;
    
    const order = await orderService.getOrderById(parseInt(id), userId);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { address_id } = req.body;
    
    const order = await orderService.createOrder(userId, parseInt(address_id));
    
    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order
    });
  } catch (error) {
    if (error.message === 'Cart is empty') {
      return res.status(400).json({
        success: false,
        error: 'Cannot create order: cart is empty'
      });
    }
    if (error.message === 'Address not found') {
      return res.status(404).json({
        success: false,
        error: 'Delivery address not found'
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

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['en attente', 'confirmée', 'en préparation', 'expédiée', 'livrée', 'annulée'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }
    
    const order = await orderService.updateOrderStatus(parseInt(id), status);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, user_id } = req.query;
    
    const result = await orderService.getAllOrders({
      page: parseInt(page),
      limit: parseInt(limit),
      status,
      user_id: user_id ? parseInt(user_id) : null
    });
    
    res.json({
      success: true,
      data: result.orders,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages
      }
    });
  } catch (error) {
    next(error);
  }
};

export const cancelOrder = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;
    
    const order = await orderService.cancelOrder(parseInt(id), userId);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: order
    });
  } catch (error) {
    if (error.message === 'Cannot cancel order') {
      return res.status(400).json({
        success: false,
        error: 'Order cannot be cancelled (already shipped or delivered)'
      });
    }
    next(error);
  }
};
