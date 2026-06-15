const monitoringModel = require('../models/monitoringModel');

function enrichMetrics(metrics, metricType) {
  return metrics.map((m) => {
    const value = parseFloat(m.metric_value);
    let status = 'normal';

    if (m.threshold_critical && value >= m.threshold_critical) {
      status = 'critical';
    } else if (m.threshold_warning && value >= m.threshold_warning) {
      status = 'warning';
    }

    return {
      id: m.id,
      resource_id: m.resource_id,
      resource_name: m.resource_name,
      resource_type: m.resource_type,
      aws_resource_id: m.aws_resource_id,
      metric_type: metricType,
      value,
      unit: m.unit,
      status,
      threshold_warning: m.threshold_warning ? parseFloat(m.threshold_warning) : null,
      threshold_critical: m.threshold_critical ? parseFloat(m.threshold_critical) : null,
      recorded_at: m.recorded_at,
    };
  });
}

async function getCpuUsage() {
  const metrics = await monitoringModel.getMetricsByType('cpu');
  return enrichMetrics(metrics, 'cpu');
}

async function getMemoryUsage() {
  const metrics = await monitoringModel.getMetricsByType('memory');
  return enrichMetrics(metrics, 'memory');
}

async function getDiskUsage() {
  const metrics = await monitoringModel.getMetricsByType('disk');
  return enrichMetrics(metrics, 'disk');
}

async function getNetworkUsage() {
  const metrics = await monitoringModel.getMetricsByType('network');
  return enrichMetrics(metrics, 'network');
}

async function getServerStatus() {
  return monitoringModel.getServerStatus();
}

async function getMonitoringSummary() {
  const summary = await monitoringModel.getSummary();
  const latest = await monitoringModel.getLatestMetrics();

  return {
    ...summary,
    latest_metrics: latest,
    timestamp: new Date().toISOString(),
  };
}

module.exports = {
  getCpuUsage,
  getMemoryUsage,
  getDiskUsage,
  getNetworkUsage,
  getServerStatus,
  getMonitoringSummary,
};
