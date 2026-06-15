const reportsModel = require('../models/reportsModel');
const { AppError } = require('../middleware/errorHandler');

async function getMonthlyReport() {
  const report = await reportsModel.findByType('monthly');
  if (!report) {
    throw new AppError('Monthly report not found.', 404);
  }
  return report;
}

async function getRevenueReport() {
  const report = await reportsModel.findByType('revenue');
  if (!report) {
    throw new AppError('Revenue report not found.', 404);
  }
  return report;
}

async function getInfrastructureReport() {
  const report = await reportsModel.findByType('infrastructure');
  if (!report) {
    throw new AppError('Infrastructure report not found.', 404);
  }
  return report;
}

async function getBackupReport() {
  const report = await reportsModel.findByType('backup');
  if (!report) {
    throw new AppError('Backup report not found.', 404);
  }
  return report;
}

async function getAllReports() {
  return reportsModel.findAll();
}

module.exports = {
  getMonthlyReport,
  getRevenueReport,
  getInfrastructureReport,
  getBackupReport,
  getAllReports,
};
