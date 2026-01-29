import * as categoryService from '../services/category.service.js';

export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await categoryService.getAllCategories();
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await categoryService.getCategoryById(parseInt(id));
    
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, description, parent_category_id } = req.body;
    
    const category = await categoryService.createCategory({
      name,
      description,
      parent_category_id: parent_category_id ? parseInt(parent_category_id) : null
    });
    
    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, parent_category_id } = req.body;
    
    const category = await categoryService.updateCategory(parseInt(id), {
      name,
      description,
      parent_category_id: parent_category_id ? parseInt(parent_category_id) : null
    });
    
    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Category updated successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const deleted = await categoryService.deleteCategory(parseInt(id));
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Category not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    if (error.message.includes('Cannot delete category with products')) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete category: products are still associated with it'
      });
    }
    next(error);
  }
};
