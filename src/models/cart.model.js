import db from '../db/index.js';

export const findByUserId = async (userId) => {
  const query = `
    SELECT 
      c.cart_id,
      c.user_id,
      c.product_id,
      c.quantity,
      c.added_at,
      p.name as product_name,
      p.price,
      p.image_url,
      p.stock_quantity,
      (c.quantity * p.price) as subtotal
    FROM ecommerce.cart c
    INNER JOIN ecommerce.products p ON c.product_id = p.product_id
    WHERE c.user_id = $1
    ORDER BY c.added_at DESC
  `;
  
  const result = await db.query(query, [userId]);
  
  // Calculer le total du panier
  const total = result.rows.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);
  
  return {
    items: result.rows,
    total: total.toFixed(2),
    itemCount: result.rows.length
  };
};

export const findByUserAndProduct = async (userId, productId) => {
  const query = `
    SELECT cart_id, user_id, product_id, quantity, added_at
    FROM ecommerce.cart
    WHERE user_id = $1 AND product_id = $2
  `;
  
  const result = await db.query(query, [userId, productId]);
  return result.rows[0];
};

export const create = async (userId, productId, quantity) => {
  const query = `
    INSERT INTO ecommerce.cart (user_id, product_id, quantity)
    VALUES ($1, $2, $3)
    RETURNING cart_id, user_id, product_id, quantity, added_at
  `;
  
  const result = await db.query(query, [userId, productId, quantity]);
  return result.rows[0];
};

export const updateQuantity = async (cartId, quantity) => {
  const query = `
    UPDATE ecommerce.cart
    SET quantity = $1
    WHERE cart_id = $2
    RETURNING cart_id, user_id, product_id, quantity, added_at
  `;
  
  const result = await db.query(query, [quantity, cartId]);
  return result.rows[0];
};

export const incrementQuantity = async (cartId, increment) => {
  const query = `
    UPDATE ecommerce.cart
    SET quantity = quantity + $1
    WHERE cart_id = $2
    RETURNING cart_id, user_id, product_id, quantity, added_at
  `;
  
  const result = await db.query(query, [increment, cartId]);
  return result.rows[0];
};

export const deleteById = async (cartId, userId) => {
  const query = `
    DELETE FROM ecommerce.cart
    WHERE cart_id = $1 AND user_id = $2
    RETURNING cart_id
  `;
  
  const result = await db.query(query, [cartId, userId]);
  return result.rows[0];
};

export const clearByUserId = async (userId) => {
  const query = `
    DELETE FROM ecommerce.cart
    WHERE user_id = $1
  `;
  
  await db.query(query, [userId]);
};

export const findById = async (cartId, userId) => {
  const query = `
    SELECT cart_id, user_id, product_id, quantity, added_at
    FROM ecommerce.cart
    WHERE cart_id = $1 AND user_id = $2
  `;
  
  const result = await db.query(query, [cartId, userId]);
  return result.rows[0];
};

