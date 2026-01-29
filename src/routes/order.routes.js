import express from 'express';
import * as orderController from '../controllers/order.controller.js';
import { authenticate, isAdmin } from '../middleware/auth.js';
import { 
  validateCreateOrder, 
  validateOrderStatus, 
  validateId,
  validatePagination 
} from '../middleware/validation.js';

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(authenticate);

// Routes utilisateur
router.get(
  '/', 
  validatePagination, 
  orderController.getUserOrders
);

router.get(
  '/:id', 
  validateId, 
  orderController.getOrderById
);

router.post(
  '/', 
  validateCreateOrder, 
  orderController.createOrder
);

router.patch(
  '/:id/cancel',
  validateId,
  orderController.cancelOrder
);

// Routes admin
router.get(
  '/admin/all', 
  isAdmin, 
  validatePagination,
  orderController.getAllOrders
);

router.patch(
  '/:id/status', 
  isAdmin, 
  validateId,
  validateOrderStatus, 
  orderController.updateOrderStatus
);

export default router;
