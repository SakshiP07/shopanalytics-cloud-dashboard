const { pool } = require('../config/db');

async function getMetricsByType(metricType) {
  const [rows] = await pool.execute(
    `SELECT m.id, m.resource_id, m.metric_type, m.metric_value, m.unit,
            m.threshold_warning, m.threshold_critical, m.recorded_at,
            r.name AS resource_name, r.resource_type, r.resource_id AS aws_resource_id
     FROM monitoring_metrics m
     JOIN infrastructure_resources r ON m.resource_id = r.id
     WHERE m.metric_type = ?
     ORDER BY m.recorded_at DESC`,
    [metricType]
  );
  return rows;
}

async function getLatestMetrics() {
  const [rows] = await pool.execute(
    `SELECT m.metric_type, m.metric_value, m.unit, m.threshold_warning,
            m.threshold_critical, m.recorded_at,
            r.name AS resource_name, r.resource_type, r.resource_id AS aws_resource_id
     FROM monitoring_metrics m
     JOIN infrastructure_resources r ON m.resource_id = r.id
     INNER JOIN (
       SELECT resource_id, metric_type, MAX(recorded_at) AS latest
       FROM monitoring_metrics
       GROUP BY resource_id, metric_type
     ) latest ON m.resource_id = latest.resource_id
            AND m.metric_type = latest.metric_type
            AND m.recorded_at = latest.latest
     ORDER BY r.name, m.metric_type`
  );
  return rows;
}

async function getServerStatus() {
  const [rows] = await pool.execute(
    `SELECT r.id, r.resource_id AS aws_resource_id, r.name, r.resource_type,
            r.region, r.status, m.metric_value AS health_score, m.recorded_at
     FROM infrastructure_resources r
     LEFT JOIN monitoring_metrics m ON r.id = m.resource_id AND m.metric_type = 'status'
     WHERE r.resource_type IN ('EC2', 'RDS')
     ORDER BY r.name`
  );
  return rows.map((row) => ({
    ...row,
    health: row.health_score === 1 || row.health_score === '1' ? 'healthy' : 'unhealthy',
  }));
}

async function getSummary() {
  const [cpu] = await pool.execute(
    `SELECT AVG(metric_value) AS avg_value, MAX(metric_value) AS max_value
     FROM monitoring_metrics WHERE metric_type = 'cpu'`
  );
  const [memory] = await pool.execute(
    `SELECT AVG(metric_value) AS avg_value, MAX(metric_value) AS max_value
     FROM monitoring_metrics WHERE metric_type = 'memory'`
  );
  const [disk] = await pool.execute(
    `SELECT AVG(metric_value) AS avg_value, MAX(metric_value) AS max_value
     FROM monitoring_metrics WHERE metric_type = 'disk'`
  );
  const [network] = await pool.execute(
    `SELECT AVG(metric_value) AS avg_value, MAX(metric_value) AS max_value
     FROM monitoring_metrics WHERE metric_type = 'network'`
  );

  const servers = await getServerStatus();
  const healthyCount = servers.filter((s) => s.health === 'healthy').length;

  return {
    cpu: { average: parseFloat(cpu[0].avg_value) || 0, peak: parseFloat(cpu[0].max_value) || 0, unit: 'percent' },
    memory: { average: parseFloat(memory[0].avg_value) || 0, peak: parseFloat(memory[0].max_value) || 0, unit: 'percent' },
    disk: { average: parseFloat(disk[0].avg_value) || 0, peak: parseFloat(disk[0].max_value) || 0, unit: 'percent' },
    network: { average: parseFloat(network[0].avg_value) || 0, peak: parseFloat(network[0].max_value) || 0, unit: 'Mbps' },
    servers: { total: servers.length, healthy: healthyCount, unhealthy: servers.length - healthyCount },
  };
}

module.exports = { getMetricsByType, getLatestMetrics, getServerStatus, getSummary };
