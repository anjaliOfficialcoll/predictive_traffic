import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Monitor, 
  Zap, 
  Clock, 
  Wifi, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Database,
  Users
} from 'lucide-react';
import { LiveMonitoringData } from '../types/traffic';

interface LiveMonitoringDashboardProps {
  monitoringData: LiveMonitoringData;
}

const LiveMonitoringDashboard: React.FC<LiveMonitoringDashboardProps> = ({ 
  monitoringData 
}) => {
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    currentTraffic: 1247,
    processedRequests: 15420,
    activeOperators: 3,
    systemLoad: 67
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeMetrics(prev => ({
        currentTraffic: prev.currentTraffic + Math.floor(Math.random() * 20 - 10),
        processedRequests: prev.processedRequests + Math.floor(Math.random() * 50),
        activeOperators: Math.max(1, prev.activeOperators + Math.floor(Math.random() * 3 - 1)),
        systemLoad: Math.max(30, Math.min(95, prev.systemLoad + Math.floor(Math.random() * 10 - 5)))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'optimal': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'optimal': return <CheckCircle className="w-5 h-5" />;
      case 'warning': return <AlertTriangle className="w-5 h-5" />;
      case 'critical': return <AlertTriangle className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <Monitor className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Live Monitoring Dashboard</h3>
            <p className="text-sm text-gray-600">Real-time system oversight and control</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">Live</span>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getHealthColor(monitoringData.systemHealth)}`}>
              {getHealthIcon(monitoringData.systemHealth)}
              <span className="text-sm font-medium capitalize">{monitoringData.systemHealth}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500">System Health</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">{monitoringData.activeIncidents}</span>
          </div>
          <p className="text-xs text-gray-500">Active Incidents</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">{monitoringData.controlledDevices}</span>
          </div>
          <p className="text-xs text-gray-500">Controlled Devices</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">{monitoringData.averageResponseTime}s</span>
          </div>
          <p className="text-xs text-gray-500">Avg Response Time</p>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h4 className="font-semibold text-gray-900 mb-4">Real-time Traffic Metrics</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-600">Current Traffic Volume</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">{realTimeMetrics.currentTraffic.toLocaleString()}</div>
                <div className="text-xs text-green-600">+2.3% from last hour</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Database className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Data Processing Rate</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">{monitoringData.dataProcessingRate}/min</div>
                <div className="text-xs text-blue-600">Optimal performance</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Wifi className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-600">Network Latency</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">{monitoringData.networkLatency}ms</div>
                <div className="text-xs text-green-600">Excellent</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-gray-600">Active Operators</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">{realTimeMetrics.activeOperators}</div>
                <div className="text-xs text-gray-600">On duty</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h4 className="font-semibold text-gray-900 mb-4">System Performance</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>System Load</span>
                <span>{realTimeMetrics.systemLoad}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    realTimeMetrics.systemLoad > 80 ? 'bg-red-500' :
                    realTimeMetrics.systemLoad > 60 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${realTimeMetrics.systemLoad}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Memory Usage</span>
                <span>72%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Network Utilization</span>
                <span>45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '45%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Database Performance</span>
                <span>91%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '91%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Activity Feed */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h4 className="font-semibold text-gray-900 mb-4">Live Activity Feed</h4>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {[
            { time: '14:32:15', action: 'Traffic signal optimized at Main St & Broadway', type: 'optimization', impact: '+15% flow' },
            { time: '14:31:42', action: 'Incident detected on Highway 101', type: 'incident', impact: 'Alert sent' },
            { time: '14:30:18', action: 'Ramp meter adjusted at Junction 5', type: 'control', impact: '+8% efficiency' },
            { time: '14:29:55', action: 'AI model updated traffic predictions', type: 'ai', impact: '92% accuracy' },
            { time: '14:28:33', action: 'Variable message sign updated', type: 'control', impact: 'Route diversion' },
            { time: '14:27:21', action: 'IoT sensor network health check completed', type: 'system', impact: '98% uptime' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'optimization' ? 'bg-green-500' :
                  activity.type === 'incident' ? 'bg-red-500' :
                  activity.type === 'control' ? 'bg-blue-500' :
                  activity.type === 'ai' ? 'bg-purple-500' : 'bg-gray-500'
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
                <p className="text-xs text-gray-600">{activity.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Control Statistics */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border">
        <h4 className="font-semibold text-gray-900 mb-4">Today's Control Statistics</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{realTimeMetrics.processedRequests.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Requests Processed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{monitoringData.operatorActions}</div>
            <div className="text-sm text-gray-600">Manual Actions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">247</div>
            <div className="text-sm text-gray-600">AI Optimizations</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">99.2%</div>
            <div className="text-sm text-gray-600">System Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMonitoringDashboard;