const pricingModel = require('../models/pricingModel');
const { AppError } = require('../middleware/errorHandler');

async function getEC2Pricing() {
  const items = await pricingModel.findByServiceType('EC2');
  if (items.length === 0) {
    throw new AppError('EC2 pricing data not found.', 404);
  }
  return {
    service: 'EC2',
    items,
    total_monthly: items.reduce((sum, i) => sum + i.monthly_cost, 0),
    total_annual: items.reduce((sum, i) => sum + i.annual_cost, 0),
  };
}

async function getRDSPricing() {
  const items = await pricingModel.findByServiceType('RDS');
  if (items.length === 0) {
    throw new AppError('RDS pricing data not found.', 404);
  }
  return {
    service: 'RDS',
    items,
    total_monthly: items.reduce((sum, i) => sum + i.monthly_cost, 0),
    total_annual: items.reduce((sum, i) => sum + i.annual_cost, 0),
  };
}

async function getS3Pricing() {
  const items = await pricingModel.findByServiceType('S3');
  if (items.length === 0) {
    throw new AppError('S3 pricing data not found.', 404);
  }
  return {
    service: 'S3',
    items,
    total_monthly: items.reduce((sum, i) => sum + i.monthly_cost, 0),
    total_annual: items.reduce((sum, i) => sum + i.annual_cost, 0),
  };
}

async function getCloudWatchPricing() {
  const items = await pricingModel.findByServiceType('CloudWatch');
  if (items.length === 0) {
    throw new AppError('CloudWatch pricing data not found.', 404);
  }
  return {
    service: 'CloudWatch',
    items,
    total_monthly: items.reduce((sum, i) => sum + i.monthly_cost, 0),
    total_annual: items.reduce((sum, i) => sum + i.annual_cost, 0),
  };
}

async function getDataTransferPricing() {
  const items = await pricingModel.findByServiceType('DataTransfer');
  if (items.length === 0) {
    throw new AppError('Data transfer pricing data not found.', 404);
  }
  return {
    service: 'DataTransfer',
    items,
    total_monthly: items.reduce((sum, i) => sum + i.monthly_cost, 0),
    total_annual: items.reduce((sum, i) => sum + i.annual_cost, 0),
  };
}

async function getPricingSummary() {
  return pricingModel.getSummary();
}

module.exports = {
  getEC2Pricing,
  getRDSPricing,
  getS3Pricing,
  getCloudWatchPricing,
  getDataTransferPricing,
  getPricingSummary,
};
