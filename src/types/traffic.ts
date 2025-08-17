export interface TrafficData {
  id: string;
  location: string;
  coordinates: [number, number];
  congestionLevel: 'light' | 'moderate' | 'heavy' | 'severe';
  speed: number;
  timestamp: Date;
  predictedCongestion?: 'light' | 'moderate' | 'heavy' | 'severe';
  iotSensorId: string;
  aiConfidence: number;
  signalOptimization?: {
    currentCycle: number;
    optimizedCycle: number;
    efficiency: number;
  };
}

export interface Route {
  id: string;
  name: string;
  distance: number;
  estimatedTime: number;
  congestionLevel: 'light' | 'moderate' | 'heavy' | 'severe';
  coordinates: [number, number][];
  aiOptimized: boolean;
  dynamicAdjustments: number;
  personalizedScore?: number;
  timeSavings?: number;
  fuelSavings?: number;
  comfortLevel?: 'high' | 'medium' | 'low';
  alternativeReason?: string;
}

export interface TrafficAlert {
  id: string;
  type: 'accident' | 'construction' | 'congestion' | 'weather';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  description: string;
  timestamp: Date;
  estimatedClearTime?: Date;
  detectedBy: 'iot_sensor' | 'ai_analysis' | 'user_report' | 'traffic_camera';
  aiProcessed: boolean;
}

export interface IoTSensor {
  id: string;
  type: 'traffic_light' | 'speed_camera' | 'flow_counter' | 'weather_station';
  location: string;
  coordinates: [number, number];
  status: 'online' | 'offline' | 'maintenance';
  lastUpdate: Date;
  data: {
    vehicleCount?: number;
    averageSpeed?: number;
    temperature?: number;
    visibility?: number;
  };
}

export interface AIAnalytics {
  predictionAccuracy: number;
  modelsRunning: number;
  dataPointsProcessed: number;
  optimizationsSuggested: number;
  realTimeProcessing: boolean;
}

export interface LiveControlSystem {
  id: string;
  name: string;
  type: 'traffic_light' | 'variable_message_sign' | 'ramp_meter' | 'lane_control';
  location: string;
  coordinates: [number, number];
  status: 'active' | 'inactive' | 'maintenance' | 'error';
  isRemoteControlled: boolean;
  lastControlAction: Date;
  currentSettings: {
    cycleTime?: number;
    greenPhase?: number;
    redPhase?: number;
    message?: string;
    meteringRate?: number;
    laneStatus?: 'open' | 'closed' | 'merge';
  };
  controlHistory: ControlAction[];
}

export interface ControlAction {
  id: string;
  timestamp: Date;
  action: string;
  parameters: Record<string, any>;
  operator: string;
  result: 'success' | 'failed' | 'pending';
  impact: {
    trafficFlow: number;
    congestionReduction: number;
  };
}

export interface LiveMonitoringData {
  timestamp: Date;
  systemHealth: 'optimal' | 'warning' | 'critical';
  activeIncidents: number;
  controlledDevices: number;
  averageResponseTime: number;
  dataProcessingRate: number;
  networkLatency: number;
  operatorActions: number;
}

export interface TravelDemandPrediction {
  id: string;
  region: string;
  coordinates: [number, number];
  currentDemand: number;
  predictedDemand: number;
  demandTrend: 'increasing' | 'decreasing' | 'stable';
  peakHours: string[];
  vehiclesNeeded: number;
  currentVehicles: number;
  demandType: 'residential' | 'commercial' | 'entertainment' | 'transport_hub';
  confidence: number;
  lastUpdated: Date;
}

export interface VehicleDispatch {
  id: string;
  vehicleType: 'taxi' | 'rideshare' | 'bus' | 'shuttle';
  currentLocation: [number, number];
  targetRegion: string;
  status: 'available' | 'dispatched' | 'occupied' | 'maintenance';
  estimatedArrival: Date;
  passengerCapacity: number;
  currentPassengers: number;
}

export interface DemandAnalytics {
  totalPredictedDemand: number;
  peakDemandTime: string;
  highDemandRegions: string[];
  vehicleUtilization: number;
  averageWaitTime: number;
  demandAccuracy: number;
  dispatchEfficiency: number;
}

export interface CommuterProfile {
  id: string;
  preferredRoutes: string[];
  travelTimes: { departure: string; arrival: string }[];
  vehicleType: 'car' | 'motorcycle' | 'bicycle' | 'public_transport';
  preferences: {
    avoidTolls: boolean;
    avoidHighways: boolean;
    preferScenic: boolean;
    prioritizeTime: boolean;
    prioritizeFuel: boolean;
  };
  frequentDestinations: { name: string; coordinates: [number, number] }[];
}

export interface PersonalizedRecommendation {
  id: string;
  type: 'route' | 'departure_time' | 'mode_change' | 'alternative_transport';
  title: string;
  description: string;
  estimatedBenefit: string;
  confidence: number;
  validUntil: Date;
  priority: 'high' | 'medium' | 'low';
}

export interface RealTimeUpdate {
  id: string;
  timestamp: Date;
  type: 'traffic' | 'incident' | 'weather' | 'construction' | 'event';
  location: string;
  message: string;
  impact: 'high' | 'medium' | 'low';
  estimatedDuration: number; // minutes
  affectedRoutes: string[];
}

export interface UserIncidentReport {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: 'traffic_jam' | 'accident' | 'roadblock' | 'hazard' | 'construction';
  description: string;
  photo?: string;
  location: string;
  coordinates: [number, number];
  hashtags: string[];
  timestamp: Date;
  verified: boolean;
  upvotes: number;
  downvotes: number;
  status: 'active' | 'resolved' | 'investigating';
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  message: string;
  timestamp: Date;
  suggestions?: string[];
}

export interface ChatbotState {
  isOpen: boolean;
  messages: ChatMessage[];
  isTyping: boolean;
}