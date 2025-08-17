import React, { useState, useEffect } from 'react';
import { BarChart3, Map, AlertCircle, Navigation, Settings, Menu, X, LogOut, Brain, Wifi, Monitor, Zap, UserCircle, Bell, HelpCircle, Shield, ChevronDown, Database, Users, Activity } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import TrafficMap from './TrafficMap';
import TrafficChart from './TrafficChart';
import AlertPanel from './AlertPanel';
import RouteRecommendations from './RouteRecommendations';
import TrafficStats from './TrafficStats';
import AIAnalyticsPanel from './AIAnalyticsPanel';
import IoTSensorPanel from './IoTSensorPanel';
import LiveControlPanel from './LiveControlPanel';
import LiveMonitoringDashboard from './LiveMonitoringDashboard';
import AIChatbot from './AIChatbot';
import { 
  mockTrafficData, 
  mockRoutes, 
  mockAlerts, 
  mockIoTSensors, 
  mockAIAnalytics, 
  mockControlSystems,
  mockLiveMonitoringData,
  generateHourlyTrafficData 
} from '../data/mockData';
import { TrafficData, Route, TrafficAlert, IoTSensor, AIAnalytics, LiveControlSystem, LiveMonitoringData } from '../types/traffic';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics' | 'ai' | 'iot' | 'control' | 'monitoring'>('dashboard');
  const [trafficData, setTrafficData] = useState<TrafficData[]>(mockTrafficData);
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  const [alerts, setAlerts] = useState<TrafficAlert[]>(mockAlerts);
  const [iotSensors, setIoTSensors] = useState<IoTSensor[]>(mockIoTSensors);
  const [aiAnalytics, setAIAnalytics] = useState<AIAnalytics>(mockAIAnalytics);
  const [controlSystems, setControlSystems] = useState<LiveControlSystem[]>(mockControlSystems);
  const [monitoringData, setMonitoringData] = useState<LiveMonitoringData>(mockLiveMonitoringData);
  const [hourlyData, setHourlyData] = useState(generateHourlyTrafficData());
  const [selectedLocation, setSelectedLocation] = useState<TrafficData | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const stats = {
    averageSpeed: Math.round(trafficData.reduce((acc, curr) => acc + curr.speed, 0) / trafficData.length),
    totalIncidents: alerts.length,
    peakHour: '8:00 AM',
    congestionTrend: 'up' as const
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prevData => 
        prevData.map(traffic => ({
          ...traffic,
          speed: Math.max(5, traffic.speed + (Math.random() - 0.5) * 10),
          timestamp: new Date(),
          aiConfidence: Math.max(0.5, Math.min(1, traffic.aiConfidence + (Math.random() - 0.5) * 0.1))
        }))
      );
      setHourlyData(generateHourlyTrafficData());
      setAIAnalytics(prev => ({
        ...prev,
        dataPointsProcessed: prev.dataPointsProcessed + Math.floor(Math.random() * 50),
        predictionAccuracy: Math.max(0.7, Math.min(1, prev.predictionAccuracy + (Math.random() - 0.5) * 0.02))
      }));
      setMonitoringData(prev => ({
        ...prev,
        timestamp: new Date(),
        dataProcessingRate: prev.dataProcessingRate + Math.floor(Math.random() * 100 - 50),
        operatorActions: prev.operatorActions + Math.floor(Math.random() * 2)
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleAlertDismiss = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const handleControlAction = (systemId: string, action: string, parameters: any) => {
    setControlSystems(prev => prev.map(system => 
      system.id === systemId 
        ? {
            ...system,
            lastControlAction: new Date(),
            controlHistory: [
              {
                id: `CA-${Date.now()}`,
                timestamp: new Date(),
                action,
                parameters,
                operator: 'Admin Control',
                result: 'success',
                impact: { trafficFlow: Math.floor(Math.random() * 20), congestionReduction: Math.floor(Math.random() * 15) }
              },
              ...system.controlHistory
            ]
          }
        : system
    ));
  };

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'ai', label: 'AI Engine', icon: Brain },
    { id: 'iot', label: 'IoT Network', icon: Wifi },
    { id: 'control', label: 'Live Control', icon: Zap },
    { id: 'monitoring', label: 'Monitoring', icon: Monitor },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <TrafficStats stats={stats} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <div className="flex items-center space-x-2 mb-3">
                  <Brain className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold">AI Status</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Prediction Accuracy</span>
                    <span className="font-medium">{(aiAnalytics.predictionAccuracy * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Models Running</span>
                    <span className="font-medium">{aiAnalytics.modelsRunning}</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <div className="flex items-center space-x-2 mb-3">
                  <Wifi className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold">IoT Network</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sensors Online</span>
                    <span className="font-medium">{iotSensors.filter(s => s.status === 'online').length}/{iotSensors.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Data Points/min</span>
                    <span className="font-medium">1,247</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <div className="flex items-center space-x-2 mb-3">
                  <Settings className="w-5 h-5 text-green-600" />
                  <h3 className="font-semibold">System Health</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Optimizations Today</span>
                    <span className="font-medium">{aiAnalytics.optimizationsSuggested}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>System Status</span>
                    <span className="font-medium text-green-600">Optimal</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <TrafficChart data={hourlyData} title="24-Hour Traffic Pattern" />
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border h-96">
                <TrafficMap trafficData={trafficData} onLocationSelect={setSelectedLocation} />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <RouteRecommendations routes={routes} />
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <AlertPanel alerts={alerts} onAlertDismiss={handleAlertDismiss} />
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <TrafficChart data={hourlyData} title="Current vs Predicted Traffic" />
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <TrafficChart data={hourlyData} type="bar" title="Congestion by Hour" />
              </div>
            </div>
            <TrafficStats stats={stats} />
          </div>
        );

      case 'ai':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <AIAnalyticsPanel analytics={aiAnalytics} />
          </div>
        );

      case 'iot':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <IoTSensorPanel sensors={iotSensors} />
          </div>
        );

      case 'control':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <LiveControlPanel 
              controlSystems={controlSystems} 
              onControlAction={handleControlAction}
            />
          </div>
        );

      case 'monitoring':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <LiveMonitoringDashboard monitoringData={monitoringData} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
            {/* Header */}
      <header className="bg-white shadow-sm border-b fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-semibold text-gray-900">Traffic Management System</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <div className="relative" style={{ zIndex: 9999 }}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="hidden md:flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
                >
                  {user?.avatar && (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  )}
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {/* Admin Profile Dropdown Menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border z-[9999]">
                    <div className="p-3 border-b border-gray-100">
                      <div className="flex items-center space-x-3">
                        {user?.avatar && (
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        )}
                        <div>
                          <p className="font-medium text-gray-900">{user?.name}</p>
                          <p className="text-sm text-gray-500">{user?.email}</p>
                          <p className="text-xs text-purple-600 capitalize flex items-center">
                            <Shield className="w-3 h-3 mr-1" />
                            {user?.role}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="py-2">
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <UserCircle className="w-4 h-4" />
                        <span>Admin Profile</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Settings className="w-4 h-4" />
                        <span>System Settings</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Users className="w-4 h-4" />
                        <span>User Management</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Database className="w-4 h-4" />
                        <span>Database Admin</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Activity className="w-4 h-4" />
                        <span>System Logs</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Bell className="w-4 h-4" />
                        <span>Admin Alerts</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <HelpCircle className="w-4 h-4" />
                        <span>Admin Help</span>
                      </button>
                    </div>
                    
                    <div className="border-t border-gray-100 py-2">
                      <button
                        onClick={() => {
                          logout();
                          setShowProfileMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Click outside to close */}
                {showProfileMenu && (
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowProfileMenu(false)}
                  />
                )}
              </div>

              {/* Mobile Profile Button */}
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                <UserCircle className="w-5 h-5" />
              </button>

              {/* Mobile Profile Menu */}
              {showProfileMenu && (
                <div className="md:hidden absolute top-16 right-4 w-56 bg-white rounded-lg shadow-lg border z-50">
                  <div className="p-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      {user?.avatar && (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{user?.name}</p>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                        <p className="text-xs text-purple-600 capitalize flex items-center">
                          <Shield className="w-3 h-3 mr-1" />
                          {user?.role}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="py-2">
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <UserCircle className="w-4 h-4" />
                      <span>Admin Profile</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Settings className="w-4 h-4" />
                      <span>System Settings</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Users className="w-4 h-4" />
                      <span>User Management</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Database className="w-4 h-4" />
                      <span>Database Admin</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Activity className="w-4 h-4" />
                      <span>System Logs</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Bell className="w-4 h-4" />
                      <span>Admin Alerts</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <HelpCircle className="w-4 h-4" />
                      <span>Admin Help</span>
                    </button>
                  </div>
                  
                  <div className="border-t border-gray-100 py-2">
                    <button
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-2 w-full px-3 py-2 rounded-md text-base font-medium ${
                      activeTab === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
        {renderContent()}
      </main>

      {/* AI Chatbot */}
      <AIChatbot trafficData={trafficData} routes={routes} />
    </div>
  );
};

export default AdminDashboard;