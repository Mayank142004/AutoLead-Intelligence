const express = require('express');
const router = express.Router();
const mockDataService = require('../services/mockDataService');

router.get('/dashboard-overview', (req, res) => {
    const data = mockDataService.getDashboardOverview();
    res.json(data);
});

router.get('/channel-performance', (req, res) => {
    const data = mockDataService.getChannelPerformance();
    res.json(data);
});

router.get('/leads', (req, res) => {
    const data = mockDataService.getLeads();
    res.json(data);
});

module.exports = router;
