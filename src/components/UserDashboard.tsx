import React, { useState, useEffect } from 'react';
import { Map, AlertCircle, Navigation, Car, Menu, X, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import TrafficMap from './TrafficMap';
import AlertPanel from './AlertPanel';
import RouteRecommendations from './RouteRecommendations';
import TravelDemandPanel from './TravelDemandPanel';
import CommuterDashboard from './CommuterDashboard';
import AIChatbot from './AIChatbot';
import { 
  mockTrafficData, 
  mockRoutes, 
  mockAlerts,
  mockTravelDemandPredictions,
  mockVehicleDispatch,
  mockDemandAnalytics,
  mockCommuterProfile,
  mockPersonalizedRecommendations,
  mockRealTimeUpdates
} from '../data/mockData';
import { TrafficData, Route, TrafficAlert } from '../types/traffic';

const UserDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'map' | 'alerts' | 'routes' | 'demand' | 'commuter'>('map');
  const [trafficData, setTrafficData] = useState<TrafficData[]>(mockTrafficData);
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  const [alerts, setAlerts] = useState<TrafficAlert[]>(mockAlerts);
  const [selectedLocation, setSelectedLocation] = useState<TrafficData | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleAlertDismiss = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const navigation = [
    { id: 'map', label: 'Live Map', icon: Map },
    { id: 'alerts', label: 'Alerts', icon: AlertCircle },
    { id: 'routes', label: 'Routes', icon: Navigation },
    { id: 'demand', label: 'Travel Demand', icon: Car },
    { id: 'commuter', label: 'My Commute', icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'map':
        return (
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
            <TrafficMap trafficData={trafficData} onLocationSelect={setSelectedLocation} />
          </div>
        );

      case 'alerts':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <AlertPanel alerts={alerts} onAlertDismiss={handleAlertDismiss} />
          </div>
        );

      case 'routes':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <RouteRecommendations routes={routes} />
          </div>
        );

      case 'demand':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <TravelDemandPanel 
              demandPredictions={mockTravelDemandPredictions}
              vehicleDispatch={mockVehicleDispatch}
              demandAnalytics={mockDemandAnalytics}
            />
          </div>
        );

      case 'commuter':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <CommuterDashboard 
              profile={mockCommuterProfile}
              recommendations={mockPersonalizedRecommendations}
              realTimeUpdates={mockRealTimeUpdates}
              routes={routes}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Map className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">TrafficFlow AI</h1>
                </div>
              </div>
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
              <div className="hidden md:flex items-center space-x-3">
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
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-md"
              >
                <LogOut className="w-5 h-5" />
              </button>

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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* AI Chatbot */}
      <AIChatbot trafficData={trafficData} routes={routes} />
    </div>
  );
};

export default UserDashboard;