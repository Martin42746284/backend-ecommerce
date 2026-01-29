import db from '../db/index.js';

export const create = async (userData) => {
  const { email, password_hash, first_name, last_name } = userData;
  
  const query = `
    INSERT INTO ecommerce.users (email, password_hash, first_name, last_name)
    VALUES ($1, $2, $3, $4)
    RETURNING user_id, email, first_name, last_name, created_at
  `;
  
  const values = [email, password_hash, first_name, last_name];
  const result = await db.query(query, values);
  
  return result.rows[0];
};

export const findByEmail = async (email) => {
  const query = `
    SELECT user_id, email, password_hash, first_name, last_name, role, created_at
    FROM ecommerce.users
    WHERE email = $1
  `;
  
  const result = await db.query(query, [email]);
  return result.rows[0];
};

export const findById = async (userId) => {
  const query = `
    SELECT user_id, email, first_name, last_name, role, created_at
    FROM ecommerce.users
    WHERE user_id = $1
  `;
  
  const result = await db.query(query, [userId]);
  return result.rows[0];
};

export const update = async (userId, userData) => {
  const fields = [];
  const values = [];
  let paramCount = 1;
  
  if (userData.first_name !== undefined) {
    fields.push(`first_name = $${paramCount}`);
    values.push(userData.first_name);
    paramCount++;
  }
  
  if (userData.last_name !== undefined) {
    fields.push(`last_name = $${paramCount}`);
    values.push(userData.last_name);
    paramCount++;
  }
  
  if (userData.email !== undefined) {
    fields.push(`email = $${paramCount}`);
    values.push(userData.email);
    paramCount++;
  }
  
  if (userData.password_hash !== undefined) {
    fields.push(`password_hash = $${paramCount}`);
    values.push(userData.password_hash);
    paramCount++;
  }
  
  if (fields.length === 0) {
    return null;
  }
  
  values.push(userId);
  
  const query = `
    UPDATE ecommerce.users
    SET ${fields.join(', ')}
    WHERE user_id = $${paramCount}
    RETURNING user_id, email, first_name, last_name, role, created_at
  `;
  
  const result = await db.query(query, values);
  return result.rows[0];
};

export const deleteById = async (userId) => {
  const query = `
    DELETE FROM ecommerce.users
    WHERE user_id = $1
    RETURNING user_id
  `;
  
  const result = await db.query(query, [userId]);
  return result.rows[0];
};

export const emailExists = async (email) => {
  const query = `
    SELECT EXISTS(SELECT 1 FROM ecommerce.users WHERE email = $1) as exists
  `;
  
  const result = await db.query(query, [email]);
  return result.rows[0].exists;
};
