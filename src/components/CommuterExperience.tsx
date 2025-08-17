import React, { useState } from 'react';
import { 
  User, 
  Clock, 
  Navigation, 
  Star, 
  TrendingUp, 
  MapPin, 
  Smartphone,
  Bell,
  Route,
  Fuel,
  Timer,
  AlertCircle,
  CheckCircle,
  Info
} from 'lucide-react';
import { 
  CommuterProfile, 
  PersonalizedRecommendation, 
  RealTimeUpdate, 
  Route as RouteType 
} from '../types/traffic';

interface CommuterExperienceProps {
  profile: CommuterProfile;
  recommendations: PersonalizedRecommendation[];
  realTimeUpdates: RealTimeUpdate[];
  routes: RouteType[];
}

const CommuterExperience: React.FC<CommuterExperienceProps> = ({ 
  profile, 
  recommendations, 
  realTimeUpdates, 
  routes 
}) => {
  const [selectedRecommendation, setSelectedRecommendation] = useState<PersonalizedRecommendation | null>(null);

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'route': return <Navigation className="w-5 h-5" />;
      case 'departure_time': return <Clock className="w-5 h-5" />;
      case 'mode_change': return <Route className="w-5 h-5" />;
      case 'alternative_transport': return <Smartphone className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'traffic': return <Navigation className="w-4 h-4 text-blue-500" />;
      case 'incident': return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'weather': return <Info className="w-4 h-4 text-gray-500" />;
      case 'construction': return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case 'event': return <Info className="w-4 h-4 text-purple-500" />;
      default: return <Info className="w-4 h-4 text-gray-500" />;
    }
  };

  const personalizedRoutes = routes.map(route => ({
    ...route,
    personalizedScore: route.personalizedScore || Math.floor(Math.random() * 40) + 60
  })).sort((a, b) => (b.personalizedScore || 0) - (a.personalizedScore || 0));

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <User className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">My Commute Dashboard</h3>
          <p className="text-sm text-gray-600">Personalized travel recommendations and real-time updates</p>
        </div>
      </div>

      {/* Commuter Profile Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border">
        <h4 className="font-semibold text-gray-900 mb-4">Your Travel Profile</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 capitalize">{profile.vehicleType.replace('_', ' ')}</div>
            <div className="text-sm text-gray-600">Preferred Transport</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{profile.travelTimes.length}</div>
            <div className="text-sm text-gray-600">Daily Commutes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{profile.frequentDestinations.length}</div>
            <div className="text-sm text-gray-600">Frequent Places</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {profile.preferences.prioritizeTime ? 'Time' : profile.preferences.prioritizeFuel ? 'Fuel' : 'Comfort'}
            </div>
            <div className="text-sm text-gray-600">Priority</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personalized Recommendations */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <h4 className="font-semibold text-gray-900">Personalized Recommendations</h4>
          </div>
          
          <div className="space-y-3">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className={`border-l-4 p-4 rounded-r-lg cursor-pointer transition-all hover:shadow-md ${getPriorityColor(rec.priority)}`}
                onClick={() => setSelectedRecommendation(rec)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {getRecommendationIcon(rec.type)}
                    <h5 className="font-medium text-gray-900">{rec.title}</h5>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                      rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {rec.priority}
                    </span>
                    <span className="text-sm font-medium text-green-600">{rec.estimatedBenefit}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Confidence: {(rec.confidence * 100).toFixed(0)}%</span>
                  <span>Valid until: {rec.validUntil.toLocaleTimeString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Updates */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-blue-500" />
            <h4 className="font-semibold text-gray-900">Real-time Traffic Updates</h4>
          </div>
          
          <div className="space-y-3">
            {realTimeUpdates.map((update) => (
              <div key={update.id} className="bg-white p-4 rounded-lg border hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getUpdateIcon(update.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="font-medium text-gray-900 capitalize">{update.type}</h5>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        update.impact === 'high' ? 'bg-red-100 text-red-800' :
                        update.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {update.impact} impact
                      </span>
                    </div>
                    
                    <p className="text-sm font-medium text-gray-700 mb-1">{update.location}</p>
                    <p className="text-sm text-gray-600 mb-2">{update.message}</p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{update.timestamp.toLocaleTimeString()}</span>
                      <span>Duration: {update.estimatedDuration} min</span>
                    </div>
                    
                    {update.affectedRoutes.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <span className="text-xs text-gray-500">
                          Affects: {update.affectedRoutes.join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Route Recommendations */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Navigation className="w-5 h-5 text-green-500" />
          <h4 className="font-semibold text-gray-900">Personalized Route Options</h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {personalizedRoutes.map((route, index) => (
            <div
              key={route.id}
              className={`p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-lg ${
                index === 0 ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-white hover:border-blue-200'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-medium text-gray-900">{route.name}</h5>
                <div className="flex items-center space-x-2">
                  {route.personalizedScore && route.personalizedScore > 85 && (
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  )}
                  {index === 0 && (
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                      Recommended
                    </span>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="flex items-center space-x-2">
                  <Timer className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Time</p>
                    <p className="text-sm font-medium">{route.estimatedTime} min</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Distance</p>
                    <p className="text-sm font-medium">{route.distance} mi</p>
                  </div>
                </div>
              </div>

              {route.timeSavings !== undefined && route.timeSavings !== 0 && (
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className={`w-4 h-4 ${route.timeSavings > 0 ? 'text-green-500' : 'text-red-500'}`} />
                  <span className={`text-sm font-medium ${route.timeSavings > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {route.timeSavings > 0 ? '+' : ''}{route.timeSavings} min vs usual
                  </span>
                </div>
              )}

              {route.fuelSavings !== undefined && route.fuelSavings !== 0 && (
                <div className="flex items-center space-x-2 mb-2">
                  <Fuel className={`w-4 h-4 ${route.fuelSavings > 0 ? 'text-green-500' : 'text-red-500'}`} />
                  <span className={`text-sm font-medium ${route.fuelSavings > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {route.fuelSavings > 0 ? 'Save' : 'Extra'} ${Math.abs(route.fuelSavings || 0).toFixed(1)} fuel
                  </span>
                </div>
              )}

              {route.alternativeReason && (
                <p className="text-xs text-gray-600 mt-2 pt-2 border-t border-gray-100">
                  {route.alternativeReason}
                </p>
              )}

              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Match Score</span>
                  <span>{route.personalizedScore}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${route.personalizedScore}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile App Features */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border">
        <div className="flex items-center space-x-2 mb-4">
          <Smartphone className="w-6 h-6 text-purple-600" />
          <h4 className="font-semibold text-gray-900">Mobile App Features</h4>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Bell className="w-6 h-6 text-purple-600" />
            </div>
            <h5 className="font-medium text-gray-900 mb-1">Push Notifications</h5>
            <p className="text-xs text-gray-600">Real-time alerts and updates</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Navigation className="w-6 h-6 text-blue-600" />
            </div>
            <h5 className="font-medium text-gray-900 mb-1">Live Navigation</h5>
            <p className="text-xs text-gray-600">Turn-by-turn directions</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <h5 className="font-medium text-gray-900 mb-1">Smart Suggestions</h5>
            <p className="text-xs text-gray-600">AI-powered recommendations</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <h5 className="font-medium text-gray-900 mb-1">Time Optimization</h5>
            <p className="text-xs text-gray-600">Departure time suggestions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommuterExperience;