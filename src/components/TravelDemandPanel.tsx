import React from 'react';
import { 
  Car, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  MapPin, 
  Users, 
  Target,
  Activity,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { TravelDemandPrediction, VehicleDispatch, DemandAnalytics } from '../types/traffic';

interface TravelDemandPanelProps {
  demandPredictions: TravelDemandPrediction[];
  vehicleDispatch: VehicleDispatch[];
  demandAnalytics: DemandAnalytics;
}

const TravelDemandPanel: React.FC<TravelDemandPanelProps> = ({ 
  demandPredictions, 
  vehicleDispatch, 
  demandAnalytics 
}) => {
  const getDemandTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'decreasing': return <TrendingDown className="w-4 h-4 text-green-500" />;
      default: return <Activity className="w-4 h-4 text-blue-500" />;
    }
  };

  const getDemandTypeColor = (type: string) => {
    switch (type) {
      case 'residential': return 'bg-blue-100 text-blue-800';
      case 'commercial': return 'bg-purple-100 text-purple-800';
      case 'entertainment': return 'bg-pink-100 text-pink-800';
      case 'transport_hub': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getVehicleStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'text-green-600 bg-green-100';
      case 'dispatched': return 'text-blue-600 bg-blue-100';
      case 'occupied': return 'text-orange-600 bg-orange-100';
      case 'maintenance': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getVehicleStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle className="w-4 h-4" />;
      case 'dispatched': return <Target className="w-4 h-4" />;
      case 'occupied': return <Users className="w-4 h-4" />;
      case 'maintenance': return <AlertTriangle className="w-4 h-4" />;
      default: return <Car className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Car className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Travel Demand Prediction</h3>
          <p className="text-sm text-gray-600">AI-powered vehicle dispatch optimization</p>
        </div>
      </div>

      {/* Demand Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border">
          <div className="flex items-center space-x-2 mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-900">Total Demand</span>
          </div>
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {demandAnalytics.totalPredictedDemand}
          </div>
          <p className="text-sm text-gray-600">Predicted rides today</p>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-green-600" />
            <span className="font-medium text-gray-900">Peak Time</span>
          </div>
          <div className="text-2xl font-bold text-green-600 mb-1">
            {demandAnalytics.peakDemandTime}
          </div>
          <p className="text-sm text-gray-600">Highest demand period</p>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-gray-900">Utilization</span>
          </div>
          <div className="text-2xl font-bold text-purple-600 mb-1">
            {(demandAnalytics.vehicleUtilization * 100).toFixed(0)}%
          </div>
          <p className="text-sm text-gray-600">Vehicle efficiency</p>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-5 h-5 text-orange-600" />
            <span className="font-medium text-gray-900">Wait Time</span>
          </div>
          <div className="text-2xl font-bold text-orange-600 mb-1">
            {demandAnalytics.averageWaitTime}min
          </div>
          <p className="text-sm text-gray-600">Average pickup time</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Demand Predictions */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Regional Demand Predictions</h4>
          <div className="space-y-3">
            {demandPredictions.map((prediction) => (
              <div key={prediction.id} className="bg-white p-4 rounded-lg border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <h5 className="font-medium text-gray-900">{prediction.region}</h5>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${getDemandTypeColor(prediction.demandType)}`}>
                      {prediction.demandType.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getDemandTrendIcon(prediction.demandTrend)}
                    <span className="text-sm font-medium capitalize">{prediction.demandTrend}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">{prediction.currentDemand}</div>
                    <div className="text-xs text-gray-500">Current</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{prediction.predictedDemand}</div>
                    <div className="text-xs text-gray-500">Predicted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">{prediction.vehiclesNeeded}</div>
                    <div className="text-xs text-gray-500">Needed</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <Car className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">
                      {prediction.currentVehicles}/{prediction.vehiclesNeeded} vehicles
                    </span>
                  </div>
                  <div className="text-gray-500">
                    AI Confidence: {(prediction.confidence * 100).toFixed(0)}%
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-gray-100">
                  <div className="text-xs text-gray-500">
                    Peak Hours: {prediction.peakHours.join(', ')}
                  </div>
                </div>

                {prediction.currentVehicles < prediction.vehiclesNeeded && (
                  <div className="mt-2 p-2 bg-orange-50 rounded text-sm text-orange-800">
                    <AlertTriangle className="w-4 h-4 inline mr-1" />
                    Need {prediction.vehiclesNeeded - prediction.currentVehicles} more vehicles
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Dispatch Status */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Vehicle Dispatch Status</h4>
          <div className="space-y-3">
            {vehicleDispatch.map((vehicle) => (
              <div key={vehicle.id} className="bg-white p-4 rounded-lg border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Car className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900">{vehicle.id}</h5>
                      <p className="text-sm text-gray-600 capitalize">{vehicle.vehicleType}</p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getVehicleStatusColor(vehicle.status)}`}>
                    {getVehicleStatusIcon(vehicle.status)}
                    <span className="capitalize">{vehicle.status}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Target Region:</span>
                    <span className="font-medium">{vehicle.targetRegion}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Capacity:</span>
                    <span className="font-medium">{vehicle.currentPassengers}/{vehicle.passengerCapacity}</span>
                  </div>
                  {vehicle.status === 'dispatched' && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">ETA:</span>
                      <span className="font-medium">{vehicle.estimatedArrival.toLocaleTimeString()}</span>
                    </div>
                  )}
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(vehicle.currentPassengers / vehicle.passengerCapacity) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border">
        <h4 className="font-semibold text-gray-900 mb-4">Dispatch Performance Metrics</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{(demandAnalytics.demandAccuracy * 100).toFixed(0)}%</div>
            <div className="text-sm text-gray-600">Prediction Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{(demandAnalytics.dispatchEfficiency * 100).toFixed(0)}%</div>
            <div className="text-sm text-gray-600">Dispatch Efficiency</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{demandAnalytics.highDemandRegions.length}</div>
            <div className="text-sm text-gray-600">High Demand Areas</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">24/7</div>
            <div className="text-sm text-gray-600">Continuous Monitoring</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelDemandPanel;