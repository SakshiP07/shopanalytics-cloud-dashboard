const express = require('express');
const authRoutes = require('./authRoutes');
const infrastructureRoutes = require('./infrastructureRoutes');
const monitoringRoutes = require('./monitoringRoutes');
const reportsRoutes = require('./reportsRoutes');
const pricingRoutes = require('./pricingRoutes');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'ShopAnalytics Retail Intelligence Cloud API is running.',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/infrastructure', infrastructureRoutes);
router.use('/monitoring', monitoringRoutes);
router.use('/reports', reportsRoutes);
router.use('/pricing', pricingRoutes);

module.exports = router;
