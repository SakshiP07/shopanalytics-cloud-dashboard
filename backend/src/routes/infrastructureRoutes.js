const express = require('express');
const infrastructureController = require('../controllers/infrastructureController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

const router = express.Router();

router.use(authenticate);
router.use(authorize('infrastructure:read'));

router.get('/summary', infrastructureController.getSummary);
router.get('/ec2', infrastructureController.getEC2);
router.get('/ec2/:id', infrastructureController.getEC2ById);
router.get('/rds', infrastructureController.getRDS);
router.get('/s3', infrastructureController.getS3);
router.get('/vpc', infrastructureController.getVPC);
router.get('/cloudwatch', infrastructureController.getCloudWatch);

module.exports = router;
