const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const userRoutes = require('./users');
const campaignRoutes = require('./campaigns');
const adRoutes = require('./ads');
const placementRoutes = require('./placements');
const metricRoutes = require('./metrics');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/campaigns', campaignRoutes);
router.use('/ads', adRoutes);
router.use('/placements', placementRoutes);
router.use('/metrics', metricRoutes);

module.exports = router;
