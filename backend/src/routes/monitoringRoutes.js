const express = require('express');
const monitoringController = require('../controllers/monitoringController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

const router = express.Router();

router.use(authenticate);
router.use(authorize('monitoring:read'));

router.get('/summary', monitoringController.getSummary);
router.get('/cpu', monitoringController.getCpu);
router.get('/memory', monitoringController.getMemory);
router.get('/disk', monitoringController.getDisk);
router.get('/network', monitoringController.getNetwork);
router.get('/status', monitoringController.getStatus);

module.exports = router;
