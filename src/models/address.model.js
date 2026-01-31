import db from '../db/index.js';

export const findById = async (addressId, userId) => {
  const query = `
    SELECT 
      address_id,
      user_id,
      street,
      city,
      postal_code,
      country,
      is_default,
      created_at,
      updated_at
    FROM ecommerce.addresses
    WHERE address_id = $1 AND user_id = $2
  `;
  
  const result = await db.query(query, [addressId, userId]);
  return result.rows[0];
};

export const findByUserId = async (userId) => {
  const query = `
    SELECT 
      address_id,
      user_id,
      street,
      city,
      postal_code,
      country,
      is_default,
      created_at,
      updated_at
    FROM ecommerce.addresses
    WHERE user_id = $1
    ORDER BY is_default DESC, created_at DESC
  `;
  
  const result = await db.query(query, [userId]);
  return result.rows;
};

export const create = async (userId, addressData) => {
  const { street, city, postal_code, country, is_default } = addressData;
  
  const query = `
    INSERT INTO ecommerce.addresses (user_id, street, city, postal_code, country, is_default)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING address_id, user_id, street, city, postal_code, country, is_default, created_at
  `;
  
  const values = [userId, street, city, postal_code, country, is_default || false];
  const result = await db.query(query, values);
  
  return result.rows[0];
};

export const update = async (addressId, userId, addressData) => {
  const fields = [];
  const values = [];
  let paramCount = 1;
  
  if (addressData.street !== undefined) {
    fields.push(`street = $${paramCount}`);
    values.push(addressData.street);
    paramCount++;
  }
  
  if (addressData.city !== undefined) {
    fields.push(`city = $${paramCount}`);
    values.push(addressData.city);
    paramCount++;
  }
  
  if (addressData.postal_code !== undefined) {
    fields.push(`postal_code = $${paramCount}`);
    values.push(addressData.postal_code);
    paramCount++;
  }
  
  if (addressData.country !== undefined) {
    fields.push(`country = $${paramCount}`);
    values.push(addressData.country);
    paramCount++;
  }
  
  if (addressData.is_default !== undefined) {
    fields.push(`is_default = $${paramCount}`);
    values.push(addressData.is_default);
    paramCount++;
  }
  
  if (fields.length === 0) {
    return null;
  }
  
  values.push(addressId, userId);
  
  const query = `
    UPDATE ecommerce.addresses
    SET ${fields.join(', ')}
    WHERE address_id = $${paramCount} AND user_id = $${paramCount + 1}
    RETURNING address_id, user_id, street, city, postal_code, country, is_default, created_at, updated_at
  `;
  
  const result = await db.query(query, values);
  return result.rows[0];
};

export const deleteById = async (addressId, userId) => {
  const query = `
    DELETE FROM ecommerce.addresses
    WHERE address_id = $1 AND user_id = $2
    RETURNING address_id
  `;
  
  const result = await db.query(query, [addressId, userId]);
  return result.rows[0];
};

export const unsetAllDefaults = async (userId) => {
  const query = `
    UPDATE ecommerce.addresses
    SET is_default = FALSE
    WHERE user_id = $1 AND is_default = TRUE
  `;
  
  await db.query(query, [userId]);
};

export const getDefaultAddress = async (userId) => {
  const query = `
    SELECT 
      address_id,
      user_id,
      street,
      city,
      postal_code,
      country,
      is_default,
      created_at,
      updated_at
    FROM ecommerce.addresses
    WHERE user_id = $1 AND is_default = TRUE
    LIMIT 1
  `;
  
  const result = await db.query(query, [userId]);
  return result.rows[0];
};

export const countByUserId = async (userId) => {
  const query = `
    SELECT COUNT(*) as count
    FROM ecommerce.addresses
    WHERE user_id = $1
  `;
  
  const result = await db.query(query, [userId]);
  return parseInt(result.rows[0].count);
};