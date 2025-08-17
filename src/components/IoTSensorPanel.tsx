import React from 'react';
import { Wifi, WifiOff, Wrench, Camera, Thermometer, Eye, Car } from 'lucide-react';
import { IoTSensor } from '../types/traffic';

interface IoTSensorPanelProps {
  sensors: IoTSensor[];
}

const IoTSensorPanel: React.FC<IoTSensorPanelProps> = ({ sensors }) => {
  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'traffic_light': return <Wifi className="w-5 h-5" />;
      case 'speed_camera': return <Camera className="w-5 h-5" />;
      case 'flow_counter': return <Car className="w-5 h-5" />;
      case 'weather_station': return <Thermometer className="w-5 h-5" />;
      default: return <Wifi className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-100';
      case 'offline': return 'text-red-600 bg-red-100';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <Wifi className="w-4 h-4" />;
      case 'offline': return <WifiOff className="w-4 h-4" />;
      case 'maintenance': return <Wrench className="w-4 h-4" />;
      default: return <Wifi className="w-4 h-4" />;
    }
  };

  const onlineSensors = sensors.filter(s => s.status === 'online').length;
  const totalSensors = sensors.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Wifi className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">IoT Sensor Network</h3>
            <p className="text-sm text-gray-600">Real-time data collection infrastructure</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">{onlineSensors}/{totalSensors}</div>
          <div className="text-sm text-gray-600">Sensors Online</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sensors.map((sensor) => (
          <div key={sensor.id} className="bg-white p-4 rounded-lg border hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  sensor.status === 'online' ? 'bg-green-100' :
                  sensor.status === 'offline' ? 'bg-red-100' : 'bg-yellow-100'
                }`}>
                  {getSensorIcon(sensor.type)}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{sensor.id}</h4>
                  <p className="text-sm text-gray-600 capitalize">{sensor.type.replace('_', ' ')}</p>
                </div>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getStatusColor(sensor.status)}`}>
                {getStatusIcon(sensor.status)}
                <span className="capitalize">{sensor.status}</span>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center text-sm text-gray-600">
                <Eye className="w-4 h-4 mr-2" />
                {sensor.location}
              </div>
              <div className="text-xs text-gray-500">
                Last Update: {sensor.lastUpdate.toLocaleTimeString()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {sensor.data.vehicleCount !== undefined && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="text-xs text-gray-500">Vehicle Count</div>
                  <div className="font-semibold text-gray-900">{sensor.data.vehicleCount}</div>
                </div>
              )}
              {sensor.data.averageSpeed !== undefined && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="text-xs text-gray-500">Avg Speed</div>
                  <div className="font-semibold text-gray-900">{sensor.data.averageSpeed} mph</div>
                </div>
              )}
              {sensor.data.temperature !== undefined && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="text-xs text-gray-500">Temperature</div>
                  <div className="font-semibold text-gray-900">{sensor.data.temperature}°F</div>
                </div>
              )}
              {sensor.data.visibility !== undefined && (
                <div className="bg-gray-50 p-2 rounded">
                  <div className="text-xs text-gray-500">Visibility</div>
                  <div className="font-semibold text-gray-900">{sensor.data.visibility} mi</div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border">
        <h4 className="font-semibold text-gray-900 mb-3">Network Performance</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{((onlineSensors / totalSensors) * 100).toFixed(0)}%</div>
            <div className="text-sm text-gray-600">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">2.3s</div>
            <div className="text-sm text-gray-600">Avg Response</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">1,247</div>
            <div className="text-sm text-gray-600">Data Points/min</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IoTSensorPanel;