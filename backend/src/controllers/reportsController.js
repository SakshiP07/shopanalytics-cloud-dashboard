const reportsService = require('../services/reportsService');

async function getMonthly(req, res, next) {
  try {
    const data = await reportsService.getMonthlyReport();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getRevenue(req, res, next) {
  try {
    const data = await reportsService.getRevenueReport();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getInfrastructure(req, res, next) {
  try {
    const data = await reportsService.getInfrastructureReport();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getBackup(req, res, next) {
  try {
    const data = await reportsService.getBackupReport();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getAll(req, res, next) {
  try {
    const data = await reportsService.getAllReports();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

module.exports = { getMonthly, getRevenue, getInfrastructure, getBackup, getAll };
