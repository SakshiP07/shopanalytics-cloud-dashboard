const infrastructureService = require('../services/infrastructureService');

async function getEC2(req, res, next) {
  try {
    const data = await infrastructureService.getEC2Instances();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getEC2ById(req, res, next) {
  try {
    const data = await infrastructureService.getEC2Instance(req.params.id);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getRDS(req, res, next) {
  try {
    const data = await infrastructureService.getRDSInstances();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getS3(req, res, next) {
  try {
    const data = await infrastructureService.getS3Buckets();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getVPC(req, res, next) {
  try {
    const data = await infrastructureService.getVPCDetails();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getCloudWatch(req, res, next) {
  try {
    const data = await infrastructureService.getCloudWatchDetails();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
}

async function getSummary(req, res, next) {
  try {
    const data = await infrastructureService.getInfrastructureSummary();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getEC2,
  getEC2ById,
  getRDS,
  getS3,
  getVPC,
  getCloudWatch,
  getSummary,
};
