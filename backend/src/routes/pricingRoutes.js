const express = require('express');
const pricingController = require('../controllers/pricingController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

const router = express.Router();

router.use(authenticate);
router.use(authorize('pricing:read'));

router.get('/', pricingController.getAll);
router.get('/summary', pricingController.getSummary);
router.get('/ec2', pricingController.getEC2);
router.get('/rds', pricingController.getRDS);
router.get('/s3', pricingController.getS3);
router.get('/cloudwatch', pricingController.getCloudWatch);
router.get('/data-transfer', pricingController.getDataTransfer);

module.exports = router;
