const monitoringService = require('../services/monitoringService');

async function getSummary(req, res, next) {
  try {
    const data = await monitoringService.getMonitoringSummary();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getCpu(req, res, next) {
  try {
    const data = await monitoringService.getCpuUsage();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getMemory(req, res, next) {
  try {
    const data = await monitoringService.getMemoryUsage();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getDisk(req, res, next) {
  try {
    const data = await monitoringService.getDiskUsage();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getNetwork(req, res, next) {
  try {
    const data = await monitoringService.getNetworkUsage();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getStatus(req, res, next) {
  try {
    const data = await monitoringService.getServerStatus();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

module.exports = { getSummary, getCpu, getMemory, getDisk, getNetwork, getStatus };
