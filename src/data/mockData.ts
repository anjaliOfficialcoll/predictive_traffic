import { TrafficData, Route, TrafficAlert } from '../types/traffic';
import { LiveControlSystem, ControlAction, LiveMonitoringData } from '../types/traffic';

export const mockTrafficData: TrafficData[] = [
  {
    id: '1',
    location: 'Downtown Main St',
    coordinates: [40.7128, -74.0060],
    congestionLevel: 'heavy',
    speed: 15,
    timestamp: new Date(),
    predictedCongestion: 'moderate',
    iotSensorId: 'IOT-001',
    aiConfidence: 0.87,
    signalOptimization: {
      currentCycle: 120,
      optimizedCycle: 95,
      efficiency: 0.78
    }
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
    aiConfidence: 0.92,
    signalOptimization: {
      currentCycle: 90,
      optimizedCycle: 85,
      efficiency: 0.94
    }
  },
  {
    id: '3',
    location: 'Broadway Junction',
    coordinates: [40.7505, -73.9934],
    congestionLevel: 'light',
    speed: 45,
    timestamp: new Date(),
    predictedCongestion: 'moderate',
    iotSensorId: 'IOT-003',
    aiConfidence: 0.76,
    signalOptimization: {
      currentCycle: 75,
      optimizedCycle: 80,
      efficiency: 0.89
    }
  },
  {
    id: '4',
    location: 'Central Park East',
    coordinates: [40.7829, -73.9654],
    congestionLevel: 'severe',
    speed: 8,
    timestamp: new Date(),
    predictedCongestion: 'heavy',
    iotSensorId: 'IOT-004',
    aiConfidence: 0.95,
    signalOptimization: {
      currentCycle: 150,
      optimizedCycle: 110,
      efficiency: 0.65
    }
  }
];

export const mockRoutes: Route[] = [
  {
    id: 'route1',
    name: 'Main Route (via Downtown)',
    distance: 12.5,
    estimatedTime: 35,
    congestionLevel: 'heavy',
    coordinates: [[40.7128, -74.0060], [40.7589, -73.9851], [40.7505, -73.9934]],
    aiOptimized: true,
    dynamicAdjustments: 3,
    personalizedScore: 85,
    timeSavings: 0,
    fuelSavings: 0,
    comfortLevel: 'medium',
    alternativeReason: 'Your usual route'
  },
  {
    id: 'route2',
    name: 'Alternate Route (via Highway)',
    distance: 15.2,
    estimatedTime: 28,
    congestionLevel: 'moderate',
    coordinates: [[40.7128, -74.0060], [40.7829, -73.9654], [40.7505, -73.9934]],
    aiOptimized: true,
    dynamicAdjustments: 1,
    personalizedScore: 92,
    timeSavings: 7,
    fuelSavings: 2.3,
    comfortLevel: 'high',
    alternativeReason: 'Faster due to current traffic conditions'
  },
  {
    id: 'route3',
    name: 'Scenic Route',
    distance: 18.1,
    estimatedTime: 42,
    congestionLevel: 'light',
    coordinates: [[40.7128, -74.0060], [40.7900, -73.9700], [40.7505, -73.9934]],
    aiOptimized: false,
    dynamicAdjustments: 0,
    personalizedScore: 78,
    timeSavings: -7,
    fuelSavings: -1.2,
    comfortLevel: 'high',
    alternativeReason: 'Less stressful, scenic drive'
  }
];

export const mockAlerts: TrafficAlert[] = [
  {
    id: 'alert1',
    type: 'accident',
    severity: 'high',
    location: 'Downtown Main St & 5th Ave',
    description: 'Multi-vehicle accident blocking 2 lanes',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    estimatedClearTime: new Date(Date.now() + 45 * 60 * 1000),
    detectedBy: 'traffic_camera',
    aiProcessed: true
  },
  {
    id: 'alert2',
    type: 'construction',
    severity: 'medium',
    location: 'Highway 101 Mile Marker 15',
    description: 'Lane closure for road maintenance',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    estimatedClearTime: new Date(Date.now() + 6 * 60 * 60 * 1000),
    detectedBy: 'user_report',
    aiProcessed: true
  },
  {
    id: 'alert3',
    type: 'congestion',
    severity: 'medium',
    location: 'Central Park East',
    description: 'Heavy traffic due to event',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    detectedBy: 'ai_analysis',
    aiProcessed: true
  }
];

export const mockIoTSensors: IoTSensor[] = [
  {
    id: 'IOT-001',
    type: 'traffic_light',
    location: 'Downtown Main St',
    coordinates: [40.7128, -74.0060],
    status: 'online',
    lastUpdate: new Date(),
    data: {
      vehicleCount: 45,
      averageSpeed: 15
    }
  },
  {
    id: 'IOT-002',
    type: 'speed_camera',
    location: 'Highway 101 North',
    coordinates: [40.7589, -73.9851],
    status: 'online',
    lastUpdate: new Date(),
    data: {
      vehicleCount: 28,
      averageSpeed: 35
    }
  },
  {
    id: 'IOT-003',
    type: 'flow_counter',
    location: 'Broadway Junction',
    coordinates: [40.7505, -73.9934],
    status: 'online',
    lastUpdate: new Date(),
    data: {
      vehicleCount: 22,
      averageSpeed: 45
    }
  },
  {
    id: 'IOT-004',
    type: 'weather_station',
    location: 'Central Park East',
    coordinates: [40.7829, -73.9654],
    status: 'maintenance',
    lastUpdate: new Date(Date.now() - 5 * 60 * 1000),
    data: {
      temperature: 72,
      visibility: 8.5
    }
  }
];

export const mockAIAnalytics: AIAnalytics = {
  predictionAccuracy: 0.89,
  modelsRunning: 4,
  dataPointsProcessed: 15420,
  optimizationsSuggested: 12,
  realTimeProcessing: true
};

export const generateHourlyTrafficData = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  return hours.map(hour => ({
    hour: `${hour.toString().padStart(2, '0')}:00`,
    congestion: Math.random() * 100,
    prediction: Math.random() * 100
  }));
};

export const mockControlSystems: LiveControlSystem[] = [
  {
    id: 'TL-001',
    name: 'Main St & Broadway Intersection',
    type: 'traffic_light',
    location: 'Downtown Main St',
    coordinates: [40.7128, -74.0060],
    status: 'active',
    isRemoteControlled: true,
    lastControlAction: new Date(Date.now() - 5 * 60 * 1000),
    currentSettings: {
      cycleTime: 120,
      greenPhase: 45,
      redPhase: 30
    },
    controlHistory: [
      {
        id: 'CA-001',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        action: 'Adjust Signal Timing',
        parameters: { cycleTime: 120, greenPhase: 45 },
        operator: 'AI System',
        result: 'success',
        impact: { trafficFlow: 15, congestionReduction: 12 }
      }
    ]
  },
  {
    id: 'VMS-001',
    name: 'Highway 101 Variable Message Sign',
    type: 'variable_message_sign',
    location: 'Highway 101 North',
    coordinates: [40.7589, -73.9851],
    status: 'active',
    isRemoteControlled: true,
    lastControlAction: new Date(Date.now() - 15 * 60 * 1000),
    currentSettings: {
      message: 'ACCIDENT AHEAD - USE ALT ROUTE'
    },
    controlHistory: [
      {
        id: 'CA-002',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        action: 'Update Message',
        parameters: { message: 'ACCIDENT AHEAD - USE ALT ROUTE' },
        operator: 'Traffic Control Center',
        result: 'success',
        impact: { trafficFlow: 8, congestionReduction: 20 }
      }
    ]
  },
  {
    id: 'RM-001',
    name: 'Highway On-Ramp Meter',
    type: 'ramp_meter',
    location: 'Broadway Junction',
    coordinates: [40.7505, -73.9934],
    status: 'active',
    isRemoteControlled: true,
    lastControlAction: new Date(Date.now() - 2 * 60 * 1000),
    currentSettings: {
      meteringRate: 6
    },
    controlHistory: [
      {
        id: 'CA-003',
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
        action: 'Adjust Metering Rate',
        parameters: { meteringRate: 6 },
        operator: 'AI System',
        result: 'success',
        impact: { trafficFlow: 22, congestionReduction: 18 }
      }
    ]
  },
  {
    id: 'LC-001',
    name: 'Central Park Lane Control',
    type: 'lane_control',
    location: 'Central Park East',
    coordinates: [40.7829, -73.9654],
    status: 'maintenance',
    isRemoteControlled: false,
    lastControlAction: new Date(Date.now() - 60 * 60 * 1000),
    currentSettings: {
      laneStatus: 'closed'
    },
    controlHistory: [
      {
        id: 'CA-004',
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
        action: 'Close Lane for Maintenance',
        parameters: { laneStatus: 'closed' },
        operator: 'Maintenance Team',
        result: 'success',
        impact: { trafficFlow: -10, congestionReduction: -5 }
      }
    ]
  }
];

export const mockLiveMonitoringData: LiveMonitoringData = {
  timestamp: new Date(),
  systemHealth: 'optimal',
  activeIncidents: 3,
  controlledDevices: 24,
  averageResponseTime: 1.2,
  dataProcessingRate: 2847,
  networkLatency: 45,
  operatorActions: 8
};

export const mockTravelDemandPredictions: TravelDemandPrediction[] = [
  {
    id: 'TD-001',
    region: 'Downtown Residential',
    coordinates: [40.7128, -74.0060],
    currentDemand: 45,
    predictedDemand: 78,
    demandTrend: 'increasing',
    peakHours: ['07:00-09:00', '17:00-19:00'],
    vehiclesNeeded: 12,
    currentVehicles: 8,
    demandType: 'residential',
    confidence: 0.89,
    lastUpdated: new Date()
  },
  {
    id: 'TD-002',
    region: 'Business District',
    coordinates: [40.7589, -73.9851],
    currentDemand: 32,
    predictedDemand: 65,
    demandTrend: 'increasing',
    peakHours: ['08:00-10:00', '12:00-14:00', '18:00-20:00'],
    vehiclesNeeded: 15,
    currentVehicles: 10,
    demandType: 'commercial',
    confidence: 0.92,
    lastUpdated: new Date()
  },
  {
    id: 'TD-003',
    region: 'Airport Terminal',
    coordinates: [40.7505, -73.9934],
    currentDemand: 28,
    predictedDemand: 42,
    demandTrend: 'stable',
    peakHours: ['06:00-08:00', '14:00-16:00', '20:00-22:00'],
    vehiclesNeeded: 18,
    currentVehicles: 16,
    demandType: 'transport_hub',
    confidence: 0.95,
    lastUpdated: new Date()
  },
  {
    id: 'TD-004',
    region: 'Entertainment District',
    coordinates: [40.7829, -73.9654],
    currentDemand: 15,
    predictedDemand: 85,
    demandTrend: 'increasing',
    peakHours: ['19:00-02:00'],
    vehiclesNeeded: 20,
    currentVehicles: 6,
    demandType: 'entertainment',
    confidence: 0.87,
    lastUpdated: new Date()
  }
];

export const mockVehicleDispatch: VehicleDispatch[] = [
  {
    id: 'VH-001',
    vehicleType: 'taxi',
    currentLocation: [40.7128, -74.0060],
    targetRegion: 'Downtown Residential',
    status: 'available',
    estimatedArrival: new Date(Date.now() + 5 * 60 * 1000),
    passengerCapacity: 4,
    currentPassengers: 0
  },
  {
    id: 'VH-002',
    vehicleType: 'rideshare',
    currentLocation: [40.7589, -73.9851],
    targetRegion: 'Business District',
    status: 'dispatched',
    estimatedArrival: new Date(Date.now() + 8 * 60 * 1000),
    passengerCapacity: 6,
    currentPassengers: 2
  },
  {
    id: 'VH-003',
    vehicleType: 'shuttle',
    currentLocation: [40.7505, -73.9934],
    targetRegion: 'Airport Terminal',
    status: 'occupied',
    estimatedArrival: new Date(Date.now() + 12 * 60 * 1000),
    passengerCapacity: 12,
    currentPassengers: 8
  }
];

export const mockDemandAnalytics: DemandAnalytics = {
  totalPredictedDemand: 270,
  peakDemandTime: '08:30 AM',
  highDemandRegions: ['Downtown Residential', 'Business District', 'Entertainment District'],
  vehicleUtilization: 0.78,
  averageWaitTime: 4.2,
  demandAccuracy: 0.91,
  dispatchEfficiency: 0.85
};

export const mockCommuterProfile = {
  id: 'commuter-001',
  preferredRoutes: ['route1', 'route2'],
  travelTimes: [
    { departure: '08:00', arrival: '08:45' },
    { departure: '17:30', arrival: '18:15' }
  ],
  vehicleType: 'car',
  preferences: {
    avoidTolls: false,
    avoidHighways: false,
    preferScenic: false,
    prioritizeTime: true,
    prioritizeFuel: false
  },
  frequentDestinations: [
    { name: 'Home', coordinates: [40.7128, -74.0060] },
    { name: 'Office', coordinates: [40.7505, -73.9934] },
    { name: 'Gym', coordinates: [40.7589, -73.9851] }
  ]
};

export const mockPersonalizedRecommendations = [
  {
    id: 'rec-001',
    type: 'departure_time',
    title: 'Leave 15 minutes earlier',
    description: 'Departing at 7:45 AM instead of 8:00 AM could save you 12 minutes due to lighter traffic',
    estimatedBenefit: '12 min faster',
    confidence: 0.89,
    validUntil: new Date(Date.now() + 2 * 60 * 60 * 1000),
    priority: 'high'
  },
  {
    id: 'rec-002',
    type: 'route',
    title: 'Take Highway Route',
    description: 'Current traffic conditions make the highway route 7 minutes faster than your usual downtown route',
    estimatedBenefit: '7 min faster',
    confidence: 0.92,
    validUntil: new Date(Date.now() + 30 * 60 * 1000),
    priority: 'high'
  },
  {
    id: 'rec-003',
    type: 'alternative_transport',
    title: 'Consider Public Transport',
    description: 'Due to heavy traffic, taking the subway could be 15 minutes faster today',
    estimatedBenefit: '15 min faster',
    confidence: 0.76,
    validUntil: new Date(Date.now() + 60 * 60 * 1000),
    priority: 'medium'
  }
];

export const mockRealTimeUpdates = [
  {
    id: 'update-001',
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
    type: 'incident',
    location: 'Main St & Broadway',
    message: 'Accident cleared, traffic returning to normal',
    impact: 'medium',
    estimatedDuration: 15,
    affectedRoutes: ['route1']
  },
  {
    id: 'update-002',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    type: 'traffic',
    location: 'Highway 101 North',
    message: 'Traffic moving smoothly, 10% faster than usual',
    impact: 'low',
    estimatedDuration: 30,
    affectedRoutes: ['route2']
  },
  {
    id: 'update-003',
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    type: 'construction',
    location: 'Central Park East',
    message: 'Lane closure extended until 6 PM, expect delays',
    impact: 'high',
    estimatedDuration: 120,
    affectedRoutes: ['route3']
  }
];

export const mockUserIncidentReports: UserIncidentReport[] = [
  {
    id: 'report-001',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    type: 'traffic_jam',
    description: 'Heavy traffic jam due to broken down vehicle in the middle lane. Traffic is moving very slowly.',
    photo: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    location: 'Anna Salai near Landmark Mall',
    coordinates: [40.7128, -74.0060],
    hashtags: ['#AnnaSalai', '#Chennai', '#TrafficJam'],
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    verified: true,
    upvotes: 12,
    downvotes: 1,
    status: 'active'
  },
  {
    id: 'report-002',
    userId: 'user-2',
    userName: 'Mike Chen',
    userAvatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    type: 'accident',
    description: 'Minor fender bender at the intersection. Police are on scene, expect delays.',
    photo: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    location: 'Mount Road & Cathedral Road Junction',
    coordinates: [40.7589, -73.9851],
    hashtags: ['#MountRoad', '#CathedralRoad', '#Accident'],
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    verified: false,
    upvotes: 8,
    downvotes: 0,
    status: 'investigating'
  },
  {
    id: 'report-003',
    userId: 'user-3',
    userName: 'Priya Sharma',
    userAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    type: 'roadblock',
    description: 'Road blocked due to fallen tree after heavy rain. Alternative routes recommended.',
    location: 'OMR near Sholinganallur',
    coordinates: [40.7505, -73.9934],
    hashtags: ['#OMR', '#Sholinganallur', '#Roadblock'],
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    verified: true,
    upvotes: 15,
    downvotes: 2,
    status: 'active'
  },
  {
    id: 'report-004',
    userId: 'user-4',
    userName: 'Raj Kumar',
    type: 'construction',
    description: 'Metro construction work causing lane closures. Traffic diverted to service road.',
    photo: 'https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    location: 'GST Road near Tambaram',
    coordinates: [40.7829, -73.9654],
    hashtags: ['#GSTRoad', '#Tambaram', '#Construction'],
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    verified: true,
    upvotes: 6,
    downvotes: 0,
    status: 'resolved'
  }
]