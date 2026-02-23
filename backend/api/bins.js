const express = require('express');
const router = express.Router();

// Mock bin data
const bins = [
  { id: 'A', fillLevel: 68, location: { lat: 43.2385, lng: 76.8895 }, district: 'Almaly' },
  { id: 'B', fillLevel: 55, location: { lat: 43.2370, lng: 76.8900 }, district: 'Almaly' },
  { id: 'C', fillLevel: 17, location: { lat: 43.2390, lng: 76.8910 }, district: 'Bostandyk' },
  { id: 'D', fillLevel: 42, location: { lat: 43.2400, lng: 76.8880 }, district: 'Almaly' },
  { id: 'E', fillLevel: 8, location: { lat: 43.2410, lng: 76.8920 }, district: 'Bostandyk' },
  { id: 'F', fillLevel: 45, location: { lat: 43.2420, lng: 76.8870 }, district: 'Almaly' },
  { id: 'G', fillLevel: 1, location: { lat: 43.2430, lng: 76.8930 }, district: 'Medeu' }
];

router.get('/', (req, res) => {
  res.json(bins);
});

router.get('/:id', (req, res) => {
  const bin = bins.find(b => b.id === req.params.id);
  if (bin) {
    res.json(bin);
  } else {
    res.status(404).json({ error: 'Bin not found' });
  }
});

router.post('/update/:id', (req, res) => {
  const { fillLevel } = req.body;
  const bin = bins.find(b => b.id === req.params.id);
  if (bin) {
    bin.fillLevel = fillLevel;
    res.json({ success: true, bin });
  } else {
    res.status(404).json({ error: 'Bin not found' });
  }
});

module.exports = router;