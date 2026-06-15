const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const SALT_ROUNDS = 10;

const DEFAULT_USERS = [
  { username: 'admin', email: 'admin@shopanalytics.com', password: 'Admin@123', role: 'Admin' },
  { username: 'manager', email: 'manager@shopanalytics.com', password: 'Manager@123', role: 'Manager' },
  { username: 'staff', email: 'staff@shopanalytics.com', password: 'Staff@123', role: 'Staff' },
];

async function runSqlFile(connection, filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  await connection.query(sql);
}

async function seedRoles(connection) {
  await connection.query(`
    INSERT INTO roles (name, description, permissions) VALUES
    ('Admin', 'Full system access including user management and infrastructure control',
     '["users:read","users:write","infrastructure:read","infrastructure:write","monitoring:read","reports:read","reports:write","pricing:read"]'),
    ('Manager', 'Operational access for monitoring, reports, and infrastructure viewing',
     '["infrastructure:read","monitoring:read","reports:read","reports:write","pricing:read"]'),
    ('Staff', 'Limited access for monitoring dashboards and basic reports',
     '["monitoring:read","reports:read"]')
  `);
}

async function seedUsers(connection) {
  const [existing] = await connection.query('SELECT COUNT(*) AS count FROM users');
  if (existing[0].count > 0) {
    console.log('Users already exist, skipping user seed.');
    return;
  }

  for (const user of DEFAULT_USERS) {
    const [roles] = await connection.query('SELECT id FROM roles WHERE name = ?', [user.role]);
    const passwordHash = await bcrypt.hash(user.password, SALT_ROUNDS);

    await connection.query(
      'INSERT INTO users (username, email, password_hash, role_id) VALUES (?, ?, ?, ?)',
      [user.username, user.email, passwordHash, roles[0].id]
    );

    console.log(`Created user: ${user.username} (${user.role})`);
  }
}

async function tableIsEmpty(connection, tableName) {
  const [rows] = await connection.query(`SELECT COUNT(*) AS count FROM ${tableName}`);
  return rows[0].count === 0;
}

async function initDatabase() {
  const rootConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    user: process.env.DB_USER || 'shopanalytics',
    password: process.env.DB_PASSWORD || 'shopanalytics_pass',
    multipleStatements: true,
  };

  const dbName = process.env.DB_NAME || 'shopanalytics_cloud';
  const schemaPath = path.join(__dirname, '../../database/schema.sql');
  const seedPath = path.join(__dirname, '../../database/seed.sql');

  console.log('Connecting to MySQL...');
  const connection = await mysql.createConnection(rootConfig);

  try {
    console.log('Running schema...');
    await runSqlFile(connection, schemaPath);

    await connection.changeUser({ database: dbName });

    if (await tableIsEmpty(connection, 'roles')) {
      console.log('Seeding roles...');
      await seedRoles(connection);
      console.log('Seeding default users...');
      await seedUsers(connection);
      console.log('Running seed data...');
      await runSqlFile(connection, seedPath);
    } else {
      console.log('Seed data already present, skipping.');
      await seedUsers(connection);
    }

    console.log('Database initialization completed successfully.');
  } finally {
    await connection.end();
  }
}

initDatabase().catch((error) => {
  console.error('Database initialization failed:', error.message);
  process.exit(1);
});
