import db from '../db/index.js';

export const create = async (orderData, client = db) => {
  const { user_id, address_id, total_amount, status } = orderData;
  
  const query = `
    INSERT INTO ecommerce.orders (user_id, address_id, total_amount, status)
    VALUES ($1, $2, $3, $4)
    RETURNING order_id, user_id, address_id, total_amount, status, created_at
  `;
  
  const values = [user_id, address_id, total_amount, status || 'en attente'];
  const result = await client.query(query, values);
  
  return result.rows[0];
};

export const createOrderItems = async (orderId, items, client = db) => {
  const query = `
    INSERT INTO ecommerce.order_items (order_id, product_id, quantity, unit_price)
    VALUES ($1, $2, $3, $4)
    RETURNING order_item_id, order_id, product_id, quantity, unit_price
  `;
  
  const orderItems = [];
  
  for (const item of items) {
    const values = [orderId, item.product_id, item.quantity, item.unit_price];
    const result = await client.query(query, values);
    orderItems.push(result.rows[0]);
  }
  
  return orderItems;
};

export const findById = async (orderId, userId = null) => {
  let query = `
    SELECT 
      o.order_id,
      o.user_id,
      o.total_amount,
      o.status,
      o.created_at,
      u.email,
      u.first_name,
      u.last_name,
      a.street,
      a.city,
      a.postal_code,
      a.country
    FROM ecommerce.orders o
    INNER JOIN ecommerce.users u ON o.user_id = u.user_id
    LEFT JOIN ecommerce.addresses a ON o.address_id = a.address_id
    WHERE o.order_id = $1
  `;
  
  const values = [orderId];
  
  if (userId !== null) {
    query += ` AND o.user_id = $2`;
    values.push(userId);
  }
  
  const result = await db.query(query, values);
  
  if (result.rows.length === 0) {
    return null;
  }
  
  const order = result.rows[0];
  
  // Récupérer les items de la commande
  const itemsQuery = `
    SELECT 
      oi.order_item_id,
      oi.product_id,
      oi.quantity,
      oi.unit_price,
      p.name as product_name,
      p.image_url,
      (oi.quantity * oi.unit_price) as subtotal
    FROM ecommerce.order_items oi
    INNER JOIN ecommerce.products p ON oi.product_id = p.product_id
    WHERE oi.order_id = $1
  `;
  
  const itemsResult = await db.query(itemsQuery, [orderId]);
  order.items = itemsResult.rows;
  
  return order;
};

export const findByUserId = async (userId, filters) => {
  const { page, limit, status } = filters;
  const offset = (page - 1) * limit;
  
  let query = `
    SELECT 
      o.order_id,
      o.total_amount,
      o.status,
      o.created_at,
      COUNT(oi.order_item_id) as item_count
    FROM ecommerce.orders o
    LEFT JOIN ecommerce.order_items oi ON o.order_id = oi.order_id
    WHERE o.user_id = $1
  `;
  
  const values = [userId];
  let paramCount = 2;
  
  if (status) {
    query += ` AND o.status = $${paramCount}`;
    values.push(status);
    paramCount++;
  }
  
  query += `
    GROUP BY o.order_id
    ORDER BY o.created_at DESC
    LIMIT $${paramCount} OFFSET $${paramCount + 1}
  `;
  
  values.push(limit, offset);
  
  const result = await db.query(query, values);
  
  // Compter le total
  let countQuery = `
    SELECT COUNT(*) as total
    FROM ecommerce.orders
    WHERE user_id = $1
  `;
  
  const countValues = [userId];
  
  if (status) {
    countQuery += ` AND status = $2`;
    countValues.push(status);
  }
  
  const countResult = await db.query(countQuery, countValues);
  const total = parseInt(countResult.rows[0].total);
  
  return {
    orders: result.rows,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};

export const findAll = async (filters) => {
  const { page, limit, status, user_id } = filters;
  const offset = (page - 1) * limit;
  
  const conditions = [];
  const values = [];
  let paramCount = 1;
  
  if (status) {
    conditions.push(`o.status = $${paramCount}`);
    values.push(status);
    paramCount++;
  }
  
  if (user_id) {
    conditions.push(`o.user_id = $${paramCount}`);
    values.push(user_id);
    paramCount++;
  }
  
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  
  const query = `
    SELECT 
      o.order_id,
      o.user_id,
      o.total_amount,
      o.status,
      o.created_at,
      u.email,
      u.first_name,
      u.last_name,
      COUNT(oi.order_item_id) as item_count
    FROM ecommerce.orders o
    INNER JOIN ecommerce.users u ON o.user_id = u.user_id
    LEFT JOIN ecommerce.order_items oi ON o.order_id = oi.order_id
    ${whereClause}
    GROUP BY o.order_id, u.email, u.first_name, u.last_name
    ORDER BY o.created_at DESC
    LIMIT $${paramCount} OFFSET $${paramCount + 1}
  `;
  
  values.push(limit, offset);
  
  const result = await db.query(query, values);
  
  // Compter le total
  const countQuery = `
    SELECT COUNT(*) as total
    FROM ecommerce.orders o
    ${whereClause}
  `;
  
  const countResult = await db.query(countQuery, values.slice(0, -2));
  const total = parseInt(countResult.rows[0].total);
  
  return {
    orders: result.rows,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};

export const updateStatus = async (orderId, status) => {
  const query = `
    UPDATE ecommerce.orders
    SET status = $1
    WHERE order_id = $2
    RETURNING order_id, user_id, total_amount, status, created_at
  `;
  
  const result = await db.query(query, [status, orderId]);
  return result.rows[0];
};

export const deleteById = async (orderId) => {
  const query = `
    DELETE FROM ecommerce.orders
    WHERE order_id = $1
    RETURNING order_id
  `;
  
  const result = await db.query(query, [orderId]);
  return result.rows[0];
};
