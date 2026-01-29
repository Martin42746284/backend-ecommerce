import db from '../db/index.js';

export const findAll = async () => {
  const query = `
    SELECT 
      c.category_id,
      c.name,
      c.description,
      c.parent_category_id,
      pc.name as parent_category_name,
      COUNT(p.product_id) as product_count
    FROM ecommerce.categories c
    LEFT JOIN ecommerce.categories pc ON c.parent_category_id = pc.category_id
    LEFT JOIN ecommerce.products p ON c.category_id = p.category_id
    GROUP BY c.category_id, pc.name
    ORDER BY c.name
  `;
  
  const result = await db.query(query);
  return result.rows;
};

export const findById = async (categoryId) => {
  const query = `
    SELECT 
      c.category_id,
      c.name,
      c.description,
      c.parent_category_id,
      pc.name as parent_category_name,
      COUNT(p.product_id) as product_count
    FROM ecommerce.categories c
    LEFT JOIN ecommerce.categories pc ON c.parent_category_id = pc.category_id
    LEFT JOIN ecommerce.products p ON c.category_id = p.category_id
    WHERE c.category_id = $1
    GROUP BY c.category_id, pc.name
  `;
  
  const result = await db.query(query, [categoryId]);
  return result.rows[0];
};

export const create = async (categoryData) => {
  const { name, description, parent_category_id } = categoryData;
  
  const query = `
    INSERT INTO ecommerce.categories (name, description, parent_category_id)
    VALUES ($1, $2, $3)
    RETURNING category_id, name, description, parent_category_id
  `;
  
  const values = [name, description, parent_category_id];
  const result = await db.query(query, values);
  
  return result.rows[0];
};

export const update = async (categoryId, categoryData) => {
  const fields = [];
  const values = [];
  let paramCount = 1;
  
  if (categoryData.name !== undefined) {
    fields.push(`name = $${paramCount}`);
    values.push(categoryData.name);
    paramCount++;
  }
  
  if (categoryData.description !== undefined) {
    fields.push(`description = $${paramCount}`);
    values.push(categoryData.description);
    paramCount++;
  }
  
  if (categoryData.parent_category_id !== undefined) {
    fields.push(`parent_category_id = $${paramCount}`);
    values.push(categoryData.parent_category_id);
    paramCount++;
  }
  
  if (fields.length === 0) {
    return null;
  }
  
  values.push(categoryId);
  
  const query = `
    UPDATE ecommerce.categories
    SET ${fields.join(', ')}
    WHERE category_id = $${paramCount}
    RETURNING category_id, name, description, parent_category_id
  `;
  
  const result = await db.query(query, values);
  return result.rows[0];
};

export const deleteById = async (categoryId) => {
  // Vérifier s'il y a des produits associés
  const checkQuery = `
    SELECT COUNT(*) as count
    FROM ecommerce.products
    WHERE category_id = $1
  `;
  
  const checkResult = await db.query(checkQuery, [categoryId]);
  
  if (parseInt(checkResult.rows[0].count) > 0) {
    throw new Error('Cannot delete category with products');
  }
  
  const query = `
    DELETE FROM ecommerce.categories
    WHERE category_id = $1
    RETURNING category_id
  `;
  
  const result = await db.query(query, [categoryId]);
  return result.rows[0];
};

export const findSubcategories = async (parentCategoryId) => {
  const query = `
    SELECT 
      category_id,
      name,
      description,
      parent_category_id
    FROM ecommerce.categories
    WHERE parent_category_id = $1
    ORDER BY name
  `;
  
  const result = await db.query(query, [parentCategoryId]);
  return result.rows;
};

export const nameExists = async (name, excludeCategoryId = null) => {
  let query = `
    SELECT EXISTS(SELECT 1 FROM ecommerce.categories WHERE name = $1
  `;
  
  const values = [name];
  
  if (excludeCategoryId) {
    query += ` AND category_id != $2`;
    values.push(excludeCategoryId);
  }
  
  query += `) as exists`;
  
  const result = await db.query(query, values);
  return result.rows[0].exists;
};
