import * as productModel from '../models/product.model.js';
import * as categoryModel from '../models/category.model.js';

export const getAllProducts = async (filters) => {
  return await productModel.findAll(filters);
};

export const getProductById = async (productId) => {
  return await productModel.findById(productId);
};

export const createProduct = async (productData) => {
  // Vérifier que la catégorie existe
  if (productData.category_id) {
    const category = await categoryModel.findById(productData.category_id);
    if (!category) {
      throw new Error('Category not found');
    }
  }
  
  // Valider le prix et le stock
  if (productData.price < 0) {
    throw new Error('Price cannot be negative');
  }
  
  if (productData.stock_quantity < 0) {
    throw new Error('Stock quantity cannot be negative');
  }
  
  return await productModel.create(productData);
};

export const updateProduct = async (productId, productData) => {
  // Vérifier que le produit existe
  const existingProduct = await productModel.findById(productId);
  if (!existingProduct) {
    return null;
  }
  
  // Vérifier la catégorie si elle est fournie
  if (productData.category_id) {
    const category = await categoryModel.findById(productData.category_id);
    if (!category) {
      throw new Error('Category not found');
    }
  }
  
  // Valider le prix et le stock
  if (productData.price !== undefined && productData.price < 0) {
    throw new Error('Price cannot be negative');
  }
  
  if (productData.stock_quantity !== undefined && productData.stock_quantity < 0) {
    throw new Error('Stock quantity cannot be negative');
  }
  
  return await productModel.update(productId, productData);
};

export const deleteProduct = async (productId) => {
  const product = await productModel.findById(productId);
  
  if (!product) {
    return false;
  }
  
  await productModel.deleteById(productId);
  return true;
};

export const getProductsByCategory = async (categoryId, pagination) => {
  // Vérifier que la catégorie existe
  const category = await categoryModel.findById(categoryId);
  if (!category) {
    throw new Error('Category not found');
  }
  
  return await productModel.findByCategory(categoryId, pagination);
};

export const checkProductStock = async (productId, quantity) => {
  const stockInfo = await productModel.checkStock(productId, quantity);
  
  if (!stockInfo) {
    throw new Error('Product not found');
  }
  
  return stockInfo;
};
