const express = require('express');
const { authenticateToken, requireUser } = require('../middleware/auth.cjs');

const router = express.Router();

// Apply authentication to all user routes
router.use(authenticateToken);
router.use(requireUser);

// Mock data for user dashboard
const mockUserData = {
  trafficData: [
    {
      id: '1',
      location: 'Downtown Main St',
      coordinates: [40.7128, -74.0060],
      congestionLevel: 'heavy',
      speed: 15,
      timestamp: new Date(),
      predictedCongestion: 'moderate'
    },
    {
      id: '2',
      location: 'Highway 101 North',
      coordinates: [40.7589, -73.9851],
      congestionLevel: 'moderate',
      speed: 35,
      timestamp: new Date(),
      predictedCongestion: 'light'
    }
  ],
  routes: [
    {
      id: 'route1',
      name: 'Main Route (via Downtown)',
      distance: 12.5,
      estimatedTime: 35,
      congestionLevel: 'heavy',
      personalizedScore: 85,
      timeSavings: 0,
      fuelSavings: 0
    },
    {
      id: 'route2',
      name: 'Alternate Route (via Highway)',
      distance: 15.2,
      estimatedTime: 28,
      congestionLevel: 'moderate',
      personalizedScore: 92,
      timeSavings: 7,
      fuelSavings: 2.3
    }
  ],
  alerts: [
    {
      id: 'alert1',
      type: 'accident',
      severity: 'high',
      location: 'Downtown Main St & 5th Ave',
      description: 'Multi-vehicle accident blocking 2 lanes',
      timestamp: new Date(Date.now() - 15 * 60 * 1000)
    }
  ]
};

// Get user dashboard data
router.get('/dashboard', (req, res) => {
  res.json({
    message: 'User dashboard data',
    data: {
      ...mockUserData,
      user: req.user
    }
  });
});

// Get live traffic map data
router.get('/traffic/live', (req, res) => {
  res.json({
    message: 'Live traffic data',
    data: mockUserData.trafficData
  });
});

// Get personalized route recommendations
router.get('/routes/recommendations', (req, res) => {
  res.json({
    message: 'Route recommendations',
    data: mockUserData.routes
  });
});

// Get user alerts
router.get('/alerts', (req, res) => {
  res.json({
    message: 'User alerts',
    data: mockUserData.alerts
  });
});

// Get travel demand predictions
router.get('/demand/predictions', (req, res) => {
  const demandData = [
    {
      id: 'TD-001',
      region: 'Downtown Residential',
      currentDemand: 45,
      predictedDemand: 78,
      demandTrend: 'increasing',
      vehiclesNeeded: 12,
      currentVehicles: 8
    }
  ];

  res.json({
    message: 'Travel demand predictions',
    data: demandData
  });
});

// Get commuter profile
router.get('/profile/commuter', (req, res) => {
  const commuterProfile = {
    id: req.user.id,
    preferredRoutes: ['route1', 'route2'],
    vehicleType: 'car',
    preferences: {
      prioritizeTime: true,
      prioritizeFuel: false,
      avoidTolls: false
    },
    frequentDestinations: [
      { name: 'Home', coordinates: [40.7128, -74.0060] },
      { name: 'Office', coordinates: [40.7505, -73.9934] }
    ]
  };

  res.json({
    message: 'Commuter profile',
    data: commuterProfile
  });
});

// Update commuter preferences
router.put('/profile/preferences', (req, res) => {
  const { preferences } = req.body;
  
  // In production, save to database
  res.json({
    message: 'Preferences updated successfully',
    data: preferences
  });
});

module.exports = router;