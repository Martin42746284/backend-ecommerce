import express from 'express';
import * as categoryController from '../controllers/category.controller.js';
import { authenticate, isAdmin } from '../middleware/auth.js';
import { validateCategory, validateId } from '../middleware/validation.js';

const router = express.Router();

// Routes publiques
router.get('/', categoryController.getAllCategories);
router.get('/:id', validateId, categoryController.getCategoryById);

// Routes admin (protégées)
router.post(
  '/', 
  authenticate, 
  isAdmin, 
  validateCategory, 
  categoryController.createCategory
);

router.put(
  '/:id', 
  authenticate, 
  isAdmin, 
  validateId,
  validateCategory,
  categoryController.updateCategory
);

router.delete(
  '/:id', 
  authenticate, 
  isAdmin, 
  validateId,
  categoryController.deleteCategory
);

export default router;
