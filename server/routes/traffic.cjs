const express = require('express');
const { authenticateToken, requireUser } = require('../middleware/auth.cjs');

const router = express.Router();

// Apply authentication to all traffic routes
router.use(authenticateToken);
router.use(requireUser);

// Get real-time traffic data
router.get('/realtime', (req, res) => {
  const trafficData = [
    {
      id: '1',
      location: 'Downtown Main St',
      coordinates: [40.7128, -74.0060],
      congestionLevel: 'heavy',
      speed: 15,
      timestamp: new Date(),
      predictedCongestion: 'moderate',
      iotSensorId: 'IOT-001',
      aiConfidence: 0.87
    },
    {
      id: '2',
      location: 'Highway 101 North',
      coordinates: [40.7589, -73.9851],
      congestionLevel: 'moderate',
      speed: 35,
      timestamp: new Date(),
      predictedCongestion: 'light',
      iotSensorId: 'IOT-002',
      aiConfidence: 0.92
    }
  ];

  res.json({
    message: 'Real-time traffic data',
    data: trafficData,
    timestamp: new Date()
  });
});

// Get traffic predictions
router.get('/predictions', (req, res) => {
  const { timeframe = '24h' } = req.query;
  
  const predictions = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, '0')}:00`,
    congestion: Math.random() * 100,
    prediction: Math.random() * 100,
    confidence: 0.8 + Math.random() * 0.2
  }));

  res.json({
    message: `Traffic predictions for ${timeframe}`,
    data: predictions,
    timeframe
  });
});

// Get route optimization
router.post('/routes/optimize', (req, res) => {
  const { origin, destination, preferences = {} } = req.body;

  if (!origin || !destination) {
    return res.status(400).json({
      error: 'Origin and destination are required'
    });
  }

  const optimizedRoutes = [
    {
      id: 'route1',
      name: 'Fastest Route',
      distance: 12.5,
      estimatedTime: 28,
      congestionLevel: 'moderate',
      personalizedScore: 92,
      timeSavings: 7,
      fuelSavings: 2.3,
      aiOptimized: true
    },
    {
      id: 'route2',
      name: 'Scenic Route',
      distance: 15.8,
      estimatedTime: 35,
      congestionLevel: 'light',
      personalizedScore: 78,
      timeSavings: 0,
      fuelSavings: -1.2,
      aiOptimized: false
    }
  ];

  res.json({
    message: 'Route optimization complete',
    data: optimizedRoutes,
    origin,
    destination,
    preferences
  });
});

// Report traffic incident
router.post('/incidents/report', (req, res) => {
  const { location, type, description, severity = 'medium' } = req.body;

  if (!location || !type || !description) {
    return res.status(400).json({
      error: 'Location, type, and description are required'
    });
  }

  const incident = {
    id: `incident-${Date.now()}`,
    location,
    type,
    description,
    severity,
    reportedBy: req.user.id,
    timestamp: new Date(),
    status: 'pending_verification'
  };

  res.json({
    message: 'Incident reported successfully',
    data: incident
  });
});

module.exports = router;