const express = require('express');
const reportsController = require('../controllers/reportsController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

const router = express.Router();

router.use(authenticate);
router.use(authorize('reports:read'));

router.get('/', reportsController.getAll);
router.get('/monthly', reportsController.getMonthly);
router.get('/revenue', reportsController.getRevenue);
router.get('/infrastructure', reportsController.getInfrastructure);
router.get('/backup', reportsController.getBackup);

module.exports = router;
