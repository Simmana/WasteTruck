const express = require('express');
const router = express.Router();

router.get('/dashboard', (req, res) => {
  res.json({
    totalContainers: 247,
    newContainers: 12,
    overfilled: 31,
    overfilledChange: -4,
    co2Saved: 124,
    co2Percentage: 12,
    activeRoutes: 8,
    completingRoutes: 2,
    collectionsToday: 89,
    efficiencyRate: 84,
    avgFillLevel: 64,
    weeklyData: [145, 168, 152, 189, 201, 178, 132],
    wasteBreakdown: {
      general: 45,
      recycling: 30,
      organic: 20,
      hazardous: 5
    }
  });
});

module.exports = router;