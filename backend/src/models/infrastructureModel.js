const { pool } = require('../config/db');

function parseResource(row) {
  if (!row) return null;
  return {
    ...row,
    details: typeof row.details === 'string' ? JSON.parse(row.details) : row.details,
  };
}

async function findByType(resourceType) {
  const [rows] = await pool.execute(
    `SELECT id, resource_type, resource_id, name, region, status,
            instance_type, storage_gb, details, monthly_cost, created_at, updated_at
     FROM infrastructure_resources
     WHERE resource_type = ?
     ORDER BY name`,
    [resourceType]
  );
  return rows.map(parseResource);
}

async function findById(id) {
  const [rows] = await pool.execute(
    `SELECT id, resource_type, resource_id, name, region, status,
            instance_type, storage_gb, details, monthly_cost, created_at, updated_at
     FROM infrastructure_resources
     WHERE id = ?`,
    [id]
  );
  return parseResource(rows[0]);
}

async function getSummary() {
  const [rows] = await pool.execute(
    `SELECT resource_type, COUNT(*) AS count,
            SUM(monthly_cost) AS total_monthly_cost,
            SUM(CASE WHEN status IN ('running', 'available', 'active') THEN 1 ELSE 0 END) AS active_count
     FROM infrastructure_resources
     GROUP BY resource_type`
  );
  return rows;
}

module.exports = { findByType, findById, getSummary };
