import express from 'express';
import * as productController from '../controllers/product.controller.js';
import { authenticate, isAdmin } from '../middleware/auth.js';
import { 
  validateProduct, 
  validateId, 
  validatePagination 
} from '../middleware/validation.js';

const router = express.Router();

// Routes publiques
router.get(
  '/', 
  validatePagination, 
  productController.getAllProducts
);

router.get(
  '/:id', 
  validateId, 
  productController.getProductById
);

router.get(
  '/category/:categoryId', 
  validatePagination,
  productController.getProductsByCategory
);

// Routes admin (protégées)
router.post(
  '/', 
  authenticate, 
  isAdmin, 
  validateProduct, 
  productController.createProduct
);

router.put(
  '/:id', 
  authenticate, 
  isAdmin, 
  validateId,
  validateProduct, 
  productController.updateProduct
);

router.delete(
  '/:id', 
  authenticate, 
  isAdmin, 
  validateId,
  productController.deleteProduct
);

export default router;
