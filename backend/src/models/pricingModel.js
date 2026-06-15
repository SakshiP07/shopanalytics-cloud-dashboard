const { pool } = require('../config/db');

function parsePricing(row) {
  if (!row) return null;
  return {
    ...row,
    details: typeof row.details === 'string' ? JSON.parse(row.details) : row.details,
    monthly_cost: parseFloat(row.monthly_cost),
    annual_cost: parseFloat(row.annual_cost),
  };
}

async function findByServiceType(serviceType) {
  const [rows] = await pool.execute(
    `SELECT id, service_type, resource_name, usage_description,
            monthly_cost, annual_cost, currency, details, updated_at
     FROM pricing_estimations
     WHERE service_type = ?
     ORDER BY monthly_cost DESC`,
    [serviceType]
  );
  return rows.map(parsePricing);
}

async function findAll() {
  const [rows] = await pool.execute(
    `SELECT id, service_type, resource_name, usage_description,
            monthly_cost, annual_cost, currency, details, updated_at
     FROM pricing_estimations
     ORDER BY service_type, monthly_cost DESC`
  );
  return rows.map(parsePricing);
}

async function getSummary() {
  const [rows] = await pool.execute(
    `SELECT service_type,
            SUM(monthly_cost) AS total_monthly,
            SUM(annual_cost) AS total_annual,
            COUNT(*) AS item_count
     FROM pricing_estimations
     GROUP BY service_type
     ORDER BY total_monthly DESC`
  );

  const items = await findAll();
  const totalMonthly = items.reduce((sum, item) => sum + item.monthly_cost, 0);
  const totalAnnual = items.reduce((sum, item) => sum + item.annual_cost, 0);

  return {
    by_service: rows.map((row) => ({
      service_type: row.service_type,
      total_monthly: parseFloat(row.total_monthly),
      total_annual: parseFloat(row.total_annual),
      item_count: row.item_count,
    })),
    total_monthly_cost: parseFloat(totalMonthly.toFixed(2)),
    total_annual_cost: parseFloat(totalAnnual.toFixed(2)),
    currency: 'USD',
    items,
  };
}

module.exports = { findByServiceType, findAll, getSummary };
