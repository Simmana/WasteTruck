const express = require('express');
const router = express.Router();

router.get('/today', (req, res) => {
  res.json({
    distance: 18.4,
    stops: 8,
    bins: ['A', 'B', 'D', 'F', 'C', 'E', 'G'],
    optimized: true
  });
});

router.post('/optimize', (req, res) => {
  // AI route optimization logic would go here
  res.json({
    message: 'Route optimized',
    route: ['A', 'B', 'D', 'F', 'C', 'E', 'G']
  });
});

module.exports = router;