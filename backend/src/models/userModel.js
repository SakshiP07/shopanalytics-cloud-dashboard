const { pool } = require('../config/db');

async function findByEmail(email) {
  const [rows] = await pool.execute(
    `SELECT u.id, u.username, u.email, u.password_hash, u.role_id, u.is_active,
            r.name AS role_name, r.permissions
     FROM users u
     JOIN roles r ON u.role_id = r.id
     WHERE u.email = ?`,
    [email]
  );
  return rows[0] || null;
}

async function findByUsername(username) {
  const [rows] = await pool.execute(
    'SELECT id FROM users WHERE username = ?',
    [username]
  );
  return rows[0] || null;
}

async function findById(id) {
  const [rows] = await pool.execute(
    `SELECT u.id, u.username, u.email, u.role_id, u.is_active, u.last_login,
            u.created_at, r.name AS role_name
     FROM users u
     JOIN roles r ON u.role_id = r.id
     WHERE u.id = ?`,
    [id]
  );
  return rows[0] || null;
}

async function create({ username, email, passwordHash, roleId }) {
  const [result] = await pool.execute(
    'INSERT INTO users (username, email, password_hash, role_id) VALUES (?, ?, ?, ?)',
    [username, email, passwordHash, roleId]
  );
  return findById(result.insertId);
}

async function updateLastLogin(id) {
  await pool.execute(
    'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?',
    [id]
  );
}

async function getRoleByName(roleName) {
  const [rows] = await pool.execute(
    'SELECT id, name, description FROM roles WHERE name = ?',
    [roleName]
  );
  return rows[0] || null;
}

module.exports = {
  findByEmail,
  findByUsername,
  findById,
  create,
  updateLastLogin,
  getRoleByName,
};
