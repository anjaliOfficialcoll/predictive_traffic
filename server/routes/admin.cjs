const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth.cjs');

const router = express.Router();

// Apply authentication and admin role check to all admin routes
router.use(authenticateToken);
router.use(requireAdmin);

// Mock data for admin dashboard
const mockAdminData = {
  systemStats: {
    totalUsers: 1247,
    activeDevices: 24,
    dataProcessingRate: 2847,
    systemHealth: 'optimal'
  },
  aiAnalytics: {
    predictionAccuracy: 0.89,
    modelsRunning: 4,
    dataPointsProcessed: 15420,
    optimizationsSuggested: 12,
    realTimeProcessing: true
  },
  iotSensors: [
    {
      id: 'IOT-001',
      type: 'traffic_light',
      location: 'Downtown Main St',
      status: 'online',
      lastUpdate: new Date(),
      data: { vehicleCount: 45, averageSpeed: 15 }
    },
    {
      id: 'IOT-002',
      type: 'speed_camera',
      location: 'Highway 101 North',
      status: 'online',
      lastUpdate: new Date(),
      data: { vehicleCount: 28, averageSpeed: 35 }
    }
  ],
  controlSystems: [
    {
      id: 'TL-001',
      name: 'Main St & Broadway Intersection',
      type: 'traffic_light',
      status: 'active',
      isRemoteControlled: true,
      currentSettings: { cycleTime: 120, greenPhase: 45 }
    }
  ]
};

// Admin dashboard overview
router.get('/dashboard', (req, res) => {
  res.json({
    message: 'Admin dashboard data',
    data: {
      ...mockAdminData,
      admin: req.user
    }
  });
});

// System analytics
router.get('/analytics', (req, res) => {
  const analyticsData = {
    trafficFlow: {
      hourly: Array.from({ length: 24 }, (_, i) => ({
        hour: `${i.toString().padStart(2, '0')}:00`,
        congestion: Math.random() * 100,
        prediction: Math.random() * 100
      }))
    },
    performance: {
      systemLoad: 67,
      memoryUsage: 72,
      networkUtilization: 45,
      databasePerformance: 91
    }
  };

  res.json({
    message: 'System analytics',
    data: analyticsData
  });
});

// AI Engine management
router.get('/ai/status', (req, res) => {
  res.json({
    message: 'AI engine status',
    data: mockAdminData.aiAnalytics
  });
});

router.post('/ai/retrain', (req, res) => {
  // Simulate AI model retraining
  res.json({
    message: 'AI model retraining initiated',
    jobId: `retrain-${Date.now()}`,
    estimatedTime: '15 minutes'
  });
});

router.put('/ai/config', (req, res) => {
  const { config } = req.body;
  
  res.json({
    message: 'AI configuration updated',
    data: config
  });
});

// IoT Network management
router.get('/iot/sensors', (req, res) => {
  res.json({
    message: 'IoT sensors data',
    data: mockAdminData.iotSensors
  });
});

router.put('/iot/sensor/:sensorId', (req, res) => {
  const { sensorId } = req.params;
  const { settings } = req.body;

  res.json({
    message: `Sensor ${sensorId} updated`,
    data: { sensorId, settings }
  });
});

router.post('/iot/sensor/:sensorId/calibrate', (req, res) => {
  const { sensorId } = req.params;

  res.json({
    message: `Sensor ${sensorId} calibration initiated`,
    jobId: `calibrate-${sensorId}-${Date.now()}`
  });
});

// Live Control systems
router.get('/control/systems', (req, res) => {
  res.json({
    message: 'Control systems data',
    data: mockAdminData.controlSystems
  });
});

router.post('/control/system/:systemId/action', (req, res) => {
  const { systemId } = req.params;
  const { action, parameters } = req.body;

  // Log the control action
  console.log(`Admin ${req.user.name} executed ${action} on system ${systemId}`);

  res.json({
    message: `Control action executed on system ${systemId}`,
    data: {
      systemId,
      action,
      parameters,
      executedBy: req.user.name,
      timestamp: new Date(),
      result: 'success'
    }
  });
});

// System monitoring
router.get('/monitoring/live', (req, res) => {
  const monitoringData = {
    timestamp: new Date(),
    systemHealth: 'optimal',
    activeIncidents: 3,
    controlledDevices: 24,
    averageResponseTime: 1.2,
    dataProcessingRate: 2847,
    networkLatency: 45,
    operatorActions: 8
  };

  res.json({
    message: 'Live monitoring data',
    data: monitoringData
  });
});

// Alert management (admin only)
router.get('/alerts/all', (req, res) => {
  const allAlerts = [
    {
      id: 'alert1',
      type: 'accident',
      severity: 'high',
      location: 'Downtown Main St & 5th Ave',
      description: 'Multi-vehicle accident blocking 2 lanes',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      status: 'active'
    },
    {
      id: 'alert2',
      type: 'construction',
      severity: 'medium',
      location: 'Highway 101 Mile Marker 15',
      description: 'Lane closure for road maintenance',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'active'
    }
  ];

  res.json({
    message: 'All system alerts',
    data: allAlerts
  });
});

router.put('/alerts/:alertId/status', (req, res) => {
  const { alertId } = req.params;
  const { status } = req.body;

  res.json({
    message: `Alert ${alertId} status updated to ${status}`,
    data: { alertId, status, updatedBy: req.user.name }
  });
});

// User management (admin only)
router.get('/users', (req, res) => {
  const users = [
    {
      id: 'user-1',
      email: 'user@example.com',
      name: 'Daily Commuter',
      role: 'user',
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'active'
    }
  ];

  res.json({
    message: 'System users',
    data: users
  });
});

module.exports = router;