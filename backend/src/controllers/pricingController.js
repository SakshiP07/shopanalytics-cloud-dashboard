const pricingService = require('../services/pricingService');

async function getAll(req, res, next) {
  try {
    const data = await pricingService.getPricingSummary();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getEC2(req, res, next) {
  try {
    const data = await pricingService.getEC2Pricing();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getRDS(req, res, next) {
  try {
    const data = await pricingService.getRDSPricing();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getS3(req, res, next) {
  try {
    const data = await pricingService.getS3Pricing();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getCloudWatch(req, res, next) {
  try {
    const data = await pricingService.getCloudWatchPricing();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getDataTransfer(req, res, next) {
  try {
    const data = await pricingService.getDataTransferPricing();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

async function getSummary(req, res, next) {
  try {
    const data = await pricingService.getPricingSummary();
    res.json({
      success: true,
      data: {
        total_monthly_cost: data.total_monthly_cost,
        total_annual_cost: data.total_annual_cost,
        currency: data.currency,
        by_service: data.by_service,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getEC2, getRDS, getS3, getCloudWatch, getDataTransfer, getSummary };
