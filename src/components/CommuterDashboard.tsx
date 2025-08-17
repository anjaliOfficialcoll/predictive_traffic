import React, { useState, useEffect } from 'react';
import { Map, AlertCircle, Navigation, Car, Menu, X, LogOut, User, ChevronRight, Settings, UserCircle, Bell, HelpCircle, Shield, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import TrafficMap from './TrafficMap';
import AlertPanel from './AlertPanel';
import RouteRecommendations from './RouteRecommendations';
import TravelDemandPanel from './TravelDemandPanel';
import CommuterExperience from './CommuterExperience';
import IncidentReportingPanel from './IncidentReportingPanel';
import AIChatbot from './AIChatbot';
import { Camera } from 'lucide-react';
import { 
  mockTrafficData, 
  mockRoutes, 
  mockAlerts,
  mockTravelDemandPredictions,
  mockVehicleDispatch,
  mockDemandAnalytics,
  mockCommuterProfile,
  mockPersonalizedRecommendations,
  mockRealTimeUpdates,
  mockUserIncidentReports
} from '../data/mockData';
import { TrafficData, Route, TrafficAlert, UserIncidentReport } from '../types/traffic';
const CommuterDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'map' | 'alerts' | 'routes' | 'demand' | 'report'>('dashboard');
  const [trafficData, setTrafficData] = useState<TrafficData[]>(mockTrafficData);
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  const [alerts, setAlerts] = useState<TrafficAlert[]>(mockAlerts);
  const [incidentReports, setIncidentReports] = useState<UserIncidentReport[]>(mockUserIncidentReports);
  const [selectedLocation, setSelectedLocation] = useState<TrafficData | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollArrow, setShowScrollArrow] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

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

  // Check if navigation needs scrolling
  useEffect(() => {
    const checkScrollNeeded = () => {
      const navElement = document.getElementById('desktop-navigation');
      if (navElement) {
        setShowScrollArrow(navElement.scrollWidth > navElement.clientWidth);
      }
    };

    checkScrollNeeded();
    window.addEventListener('resize', checkScrollNeeded);
    return () => window.removeEventListener('resize', checkScrollNeeded);
  }, []);
  const handleAlertDismiss = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const handleSubmitReport = (report: Omit<UserIncidentReport, 'id' | 'timestamp' | 'verified' | 'upvotes' | 'downvotes'>) => {
    const newReport: UserIncidentReport = {
      ...report,
      id: `report-${Date.now()}`,
      timestamp: new Date(),
      verified: false,
      upvotes: 0,
      downvotes: 0
    };
    setIncidentReports(prev => [newReport, ...prev]);
    
    // Also add to alerts for immediate visibility
    const newAlert: TrafficAlert = {
      id: `alert-${Date.now()}`,
      type: report.type === 'traffic_jam' ? 'congestion' : 
            report.type === 'accident' ? 'accident' : 
            report.type === 'construction' ? 'construction' : 'accident',
      severity: 'medium',
      location: report.location,
      description: report.description,
      timestamp: new Date(),
      detectedBy: 'user_report',
      aiProcessed: false
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const handleVoteReport = (reportId: string, vote: 'up' | 'down') => {
    setIncidentReports(prev => prev.map(report => 
      report.id === reportId 
        ? {
            ...report,
            upvotes: vote === 'up' ? report.upvotes + 1 : report.upvotes,
            downvotes: vote === 'down' ? report.downvotes + 1 : report.downvotes
          }
        : report
    ));
  };

  const navigation = [
    { id: 'dashboard', label: 'My Commute', icon: User },
    { id: 'map', label: 'Live Map', icon: Map },
    { id: 'alerts', label: 'Alerts', icon: AlertCircle },
    { id: 'routes', label: 'Routes', icon: Navigation },
    { id: 'demand', label: 'Travel Demand', icon: Car },
    { id: 'report', label: 'Report Incident', icon: Camera },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <CommuterExperience 
              profile={mockCommuterProfile}
              recommendations={mockPersonalizedRecommendations}
              realTimeUpdates={mockRealTimeUpdates}
              routes={routes}
            />
          </div>
        );

      case 'map':
        return (
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
            <TrafficMap 
              trafficData={trafficData} 
              incidentReports={incidentReports}
              onLocationSelect={setSelectedLocation} 
            />
          </div>
        );

      case 'alerts':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <AlertPanel 
              alerts={alerts} 
              incidentReports={incidentReports}
              onAlertDismiss={handleAlertDismiss} 
            />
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

      case 'report':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <IncidentReportingPanel 
              reports={incidentReports}
              onSubmitReport={handleSubmitReport}
              onVoteReport={handleVoteReport}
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
      <header className="bg-white shadow-sm border-b fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-semibold text-gray-900">Traffic Management System</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center relative">
              <nav 
                id="desktop-navigation"
                className="flex space-x-4 overflow-x-auto scrollbar-hide max-w-2xl"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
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
              {showScrollArrow && (
                <div className="ml-2 text-gray-400">
                  <ChevronRight className="w-4 h-4" />
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="hidden md:flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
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

                {/* Profile Dropdown Menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border z-50">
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
                          <p className="text-xs text-blue-600 capitalize">{user?.role}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="py-2">
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <UserCircle className="w-4 h-4" />
                        <span>My Profile</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Settings className="w-4 h-4" />
                        <span>Settings</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Bell className="w-4 h-4" />
                        <span>Notifications</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Shield className="w-4 h-4" />
                        <span>Privacy & Security</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <HelpCircle className="w-4 h-4" />
                        <span>Help & Support</span>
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
                <User className="w-5 h-5" />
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
                        <p className="text-xs text-blue-600 capitalize">{user?.role}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="py-2">
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <UserCircle className="w-4 h-4" />
                      <span>My Profile</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Bell className="w-4 h-4" />
                      <span>Notifications</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Shield className="w-4 h-4" />
                      <span>Privacy & Security</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <HelpCircle className="w-4 h-4" />
                      <span>Help & Support</span>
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

export default CommuterDashboard;