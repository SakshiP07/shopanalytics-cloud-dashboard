const infrastructureModel = require('../models/infrastructureModel');
const { AppError } = require('../middleware/errorHandler');

async function getEC2Instances() {
  return infrastructureModel.findByType('EC2');
}

async function getEC2Instance(id) {
  const instance = await infrastructureModel.findById(id);
  if (!instance || instance.resource_type !== 'EC2') {
    throw new AppError('EC2 instance not found.', 404);
  }
  return instance;
}

async function getRDSInstances() {
  return infrastructureModel.findByType('RDS');
}

async function getS3Buckets() {
  return infrastructureModel.findByType('S3');
}

async function getVPCDetails() {
  return infrastructureModel.findByType('VPC');
}

async function getCloudWatchDetails() {
  return infrastructureModel.findByType('CloudWatch');
}

async function getInfrastructureSummary() {
  const summary = await infrastructureModel.getSummary();
  const totalMonthlyCost = summary.reduce(
    (sum, item) => sum + parseFloat(item.total_monthly_cost || 0),
    0
  );

  return {
    resources_by_type: summary,
    total_resources: summary.reduce((sum, item) => sum + item.count, 0),
    total_active: summary.reduce((sum, item) => sum + item.active_count, 0),
    total_monthly_cost: parseFloat(totalMonthlyCost.toFixed(2)),
  };
}

module.exports = {
  getEC2Instances,
  getEC2Instance,
  getRDSInstances,
  getS3Buckets,
  getVPCDetails,
  getCloudWatchDetails,
  getInfrastructureSummary,
};
