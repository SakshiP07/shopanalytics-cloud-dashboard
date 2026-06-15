const { pool } = require('../config/db');

function parseReport(row) {
  if (!row) return null;
  return {
    ...row,
    data: typeof row.data === 'string' ? JSON.parse(row.data) : row.data,
  };
}

async function findByType(reportType) {
  const [rows] = await pool.execute(
    `SELECT r.id, r.report_type, r.title, r.period_start, r.period_end,
            r.summary, r.data, r.generated_at, u.username AS generated_by_username
     FROM reports r
     LEFT JOIN users u ON r.generated_by = u.id
     WHERE r.report_type = ?
     ORDER BY r.generated_at DESC
     LIMIT 1`,
    [reportType]
  );
  return parseReport(rows[0]);
}

async function findAll() {
  const [rows] = await pool.execute(
    `SELECT r.id, r.report_type, r.title, r.period_start, r.period_end,
            r.summary, r.generated_at, u.username AS generated_by_username
     FROM reports r
     LEFT JOIN users u ON r.generated_by = u.id
     ORDER BY r.generated_at DESC`
  );
  return rows;
}

module.exports = { findByType, findAll };
