import * as categoryModel from '../models/category.model.js';

export const getAllCategories = async () => {
  return await categoryModel.findAll();
};

export const getCategoryById = async (categoryId) => {
  return await categoryModel.findById(categoryId);
};

export const createCategory = async (categoryData) => {
  // Vérifier que le nom n'existe pas déjà
  const nameExists = await categoryModel.nameExists(categoryData.name);
  
  if (nameExists) {
    throw new Error('Category name already exists');
  }
  
  // Si parent_category_id est fourni, vérifier qu'il existe
  if (categoryData.parent_category_id) {
    const parentCategory = await categoryModel.findById(categoryData.parent_category_id);
    
    if (!parentCategory) {
      throw new Error('Parent category not found');
    }
  }
  
  return await categoryModel.create(categoryData);
};

export const updateCategory = async (categoryId, categoryData) => {
  // Vérifier que la catégorie existe
  const category = await categoryModel.findById(categoryId);
  
  if (!category) {
    return null;
  }
  
  // Si le nom change, vérifier qu'il n'existe pas déjà
  if (categoryData.name) {
    const nameExists = await categoryModel.nameExists(categoryData.name, categoryId);
    
    if (nameExists) {
      throw new Error('Category name already exists');
    }
  }
  
  // Si parent_category_id est fourni, vérifier qu'il existe
  if (categoryData.parent_category_id) {
    const parentCategory = await categoryModel.findById(categoryData.parent_category_id);
    
    if (!parentCategory) {
      throw new Error('Parent category not found');
    }
    
    // Empêcher une catégorie d'être son propre parent
    if (categoryData.parent_category_id === categoryId) {
      throw new Error('A category cannot be its own parent');
    }
  }
  
  return await categoryModel.update(categoryId, categoryData);
};

export const deleteCategory = async (categoryId) => {
  const category = await categoryModel.findById(categoryId);
  
  if (!category) {
    return false;
  }
  
  // La vérification des produits associés est faite dans le model
  await categoryModel.deleteById(categoryId);
  return true;
};

export const getSubcategories = async (categoryId) => {
  return await categoryModel.findSubcategories(categoryId);
};
