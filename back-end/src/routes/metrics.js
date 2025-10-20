const express = require('express');
const router = express.Router();
const metricController = require('../controllers/metricController');
const auth = require('../middleware/authMiddleware');

router.post('/click', metricController.recordClick);
router.post('/impression', metricController.recordImpression);
router.get('/ad/:adId', metricController.getMetricsByAd);

module.exports = router;
