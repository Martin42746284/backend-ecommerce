import db from '../db/index.js';

export const findAll = async (filters) => {
  const { page, limit, category_id, search, min_price, max_price, sort_by, order } = filters;
  
  const offset = (page - 1) * limit;
  const conditions = [];
  const values = [];
  let paramCount = 1;
  
  if (category_id) {
    conditions.push(`p.category_id = $${paramCount}`);
    values.push(category_id);
    paramCount++;
  }
  
  if (search) {
    conditions.push(`(p.name ILIKE $${paramCount} OR p.description ILIKE $${paramCount})`);
    values.push(`%${search}%`);
    paramCount++;
  }
  
  if (min_price) {
    conditions.push(`p.price >= $${paramCount}`);
    values.push(min_price);
    paramCount++;
  }
  
  if (max_price) {
    conditions.push(`p.price <= $${paramCount}`);
    values.push(max_price);
    paramCount++;
  }
  
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  
  // Validation du tri
  const validSortColumns = ['created_at', 'price', 'name', 'stock_quantity'];
  const validOrders = ['ASC', 'DESC'];
  const sortColumn = validSortColumns.includes(sort_by) ? sort_by : 'created_at';
  const sortOrder = validOrders.includes(order.toUpperCase()) ? order.toUpperCase() : 'DESC';
  
  const query = `
    SELECT 
      p.product_id,
      p.name,
      p.description,
      p.price,
      p.stock_quantity,
      p.image_url,
      p.created_at,
      c.category_id,
      c.name as category_name
    FROM ecommerce.products p
    LEFT JOIN ecommerce.categories c ON p.category_id = c.category_id
    ${whereClause}
    ORDER BY p.${sortColumn} ${sortOrder}
    LIMIT $${paramCount} OFFSET $${paramCount + 1}
  `;
  
  values.push(limit, offset);
  
  const result = await db.query(query, values);
  
  // Compter le total
  const countQuery = `
    SELECT COUNT(*) as total
    FROM ecommerce.products p
    ${whereClause}
  `;
  
  const countResult = await db.query(countQuery, values.slice(0, -2));
  const total = parseInt(countResult.rows[0].total);
  
  return {
    products: result.rows,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};

export const findById = async (productId) => {
  const query = `
    SELECT 
      p.product_id,
      p.name,
      p.description,
      p.price,
      p.stock_quantity,
      p.image_url,
      p.created_at,
      c.category_id,
      c.name as category_name
    FROM ecommerce.products p
    LEFT JOIN ecommerce.categories c ON p.category_id = c.category_id
    WHERE p.product_id = $1
  `;
  
  const result = await db.query(query, [productId]);
  return result.rows[0];
};

export const create = async (productData) => {
  const { name, description, price, stock_quantity, category_id, image_url } = productData;
  
  const query = `
    INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING product_id, name, description, price, stock_quantity, category_id, image_url, created_at
  `;
  
  const values = [name, description, price, stock_quantity, category_id, image_url];
  const result = await db.query(query, values);
  
  return result.rows[0];
};

export const update = async (productId, productData) => {
  const fields = [];
  const values = [];
  let paramCount = 1;
  
  if (productData.name !== undefined) {
    fields.push(`name = $${paramCount}`);
    values.push(productData.name);
    paramCount++;
  }
  
  if (productData.description !== undefined) {
    fields.push(`description = $${paramCount}`);
    values.push(productData.description);
    paramCount++;
  }
  
  if (productData.price !== undefined) {
    fields.push(`price = $${paramCount}`);
    values.push(productData.price);
    paramCount++;
  }
  
  if (productData.stock_quantity !== undefined) {
    fields.push(`stock_quantity = $${paramCount}`);
    values.push(productData.stock_quantity);
    paramCount++;
  }
  
  if (productData.category_id !== undefined) {
    fields.push(`category_id = $${paramCount}`);
    values.push(productData.category_id);
    paramCount++;
  }
  
  if (productData.image_url !== undefined) {
    fields.push(`image_url = $${paramCount}`);
    values.push(productData.image_url);
    paramCount++;
  }
  
  if (fields.length === 0) {
    return null;
  }
  
  values.push(productId);
  
  const query = `
    UPDATE ecommerce.products
    SET ${fields.join(', ')}
    WHERE product_id = $${paramCount}
    RETURNING product_id, name, description, price, stock_quantity, category_id, image_url, created_at
  `;
  
  const result = await db.query(query, values);
  return result.rows[0];
};

export const deleteById = async (productId) => {
  const query = `
    DELETE FROM ecommerce.products
    WHERE product_id = $1
    RETURNING product_id
  `;
  
  const result = await db.query(query, [productId]);
  return result.rows[0];
};

export const updateStock = async (productId, quantity) => {
  const query = `
    UPDATE ecommerce.products
    SET stock_quantity = stock_quantity + $1
    WHERE product_id = $2
    RETURNING product_id, stock_quantity
  `;
  
  const result = await db.query(query, [quantity, productId]);
  return result.rows[0];
};

export const checkStock = async (productId, requiredQuantity) => {
  const query = `
    SELECT stock_quantity >= $1 as has_stock, stock_quantity
    FROM ecommerce.products
    WHERE product_id = $2
  `;
  
  const result = await db.query(query, [requiredQuantity, productId]);
  return result.rows[0];
};

export const findByCategory = async (categoryId, pagination) => {
  const { page, limit } = pagination;
  const offset = (page - 1) * limit;
  
  const query = `
    SELECT 
      p.product_id,
      p.name,
      p.description,
      p.price,
      p.stock_quantity,
      p.image_url,
      p.created_at,
      c.name as category_name
    FROM ecommerce.products p
    LEFT JOIN ecommerce.categories c ON p.category_id = c.category_id
    WHERE p.category_id = $1
    ORDER BY p.created_at DESC
    LIMIT $2 OFFSET $3
  `;
  
  const result = await db.query(query, [categoryId, limit, offset]);
  
  const countQuery = `
    SELECT COUNT(*) as total
    FROM ecommerce.products
    WHERE category_id = $1
  `;
  
  const countResult = await db.query(countQuery, [categoryId]);
  const total = parseInt(countResult.rows[0].total);
  
  return {
    products: result.rows,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};
