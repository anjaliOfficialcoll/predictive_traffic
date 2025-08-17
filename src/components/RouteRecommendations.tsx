import React from 'react';
import { Navigation, Clock, MapPin } from 'lucide-react';
import { Route } from '../types/traffic';

interface RouteRecommendationsProps {
  routes: Route[];
  onRouteSelect?: (route: Route) => void;
}

const RouteRecommendations: React.FC<RouteRecommendationsProps> = ({ routes, onRouteSelect }) => {
  const getCongestionColor = (level: string) => {
    switch (level) {
      case 'light': return 'text-green-600 bg-green-100';
      case 'moderate': return 'text-yellow-600 bg-yellow-100';
      case 'heavy': return 'text-orange-600 bg-orange-100';
      case 'severe': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const sortedRoutes = [...routes].sort((a, b) => a.estimatedTime - b.estimatedTime);

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg flex items-center">
        <Navigation className="w-5 h-5 mr-2" />
        Route Recommendations
      </h3>
      
      <div className="space-y-3">
        {sortedRoutes.map((route, index) => (
          <div
            key={route.id}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-lg ${
              index === 0 ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-white hover:border-blue-200'
            }`}
            onClick={() => onRouteSelect?.(route)}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium">{route.name}</h4>
              <div className="flex items-center space-x-2">
                {route.aiOptimized && (
                  <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                    AI Optimized
                  </span>
                )}
                {index === 0 && (
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                    Recommended
                  </span>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-3 mb-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Distance</p>
                  <p className="text-sm font-medium">{route.distance} mi</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Est. Time</p>
                  <p className="text-sm font-medium">{route.estimatedTime} min</p>
                </div>
              </div>
              
              <div>
                <p className="text-xs text-gray-500 mb-1">Traffic</p>
                <span className={`px-2 py-1 text-xs rounded-full capitalize ${getCongestionColor(route.congestionLevel)}`}>
                  {route.congestionLevel}
                </span>
              </div>
              
              <div>
                <p className="text-xs text-gray-500">AI Adjustments</p>
                <p className="text-sm font-medium">{route.dynamicAdjustments}</p>
              </div>
            </div>
            
            {/* Enhanced Commuter Benefits */}
            {(route.timeSavings !== undefined || route.fuelSavings !== undefined) && (
              <div className="grid grid-cols-2 gap-2 mb-3">
                {route.timeSavings !== undefined && route.timeSavings !== 0 && (
                  <div className="flex items-center space-x-1 text-sm">
                    <Clock className={`w-4 h-4 ${route.timeSavings > 0 ? 'text-green-500' : 'text-red-500'}`} />
                    <span className={route.timeSavings > 0 ? 'text-green-600' : 'text-red-600'}>
                      {route.timeSavings > 0 ? '+' : ''}{route.timeSavings} min
                    </span>
                  </div>
                )}
                {route.fuelSavings !== undefined && route.fuelSavings !== 0 && (
                  <div className="flex items-center space-x-1 text-sm">
                    <span className="text-xs">⛽</span>
                    <span className={route.fuelSavings > 0 ? 'text-green-600' : 'text-red-600'}>
                      ${Math.abs(route.fuelSavings).toFixed(1)} {route.fuelSavings > 0 ? 'saved' : 'extra'}
                    </span>
                  </div>
                )}
              </div>
            )}

            {route.personalizedScore && (
              <div className="mb-3">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Personal Match</span>
                  <span>{route.personalizedScore}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${route.personalizedScore}%` }}
                  />
                </div>
              </div>
            )}
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  route.congestionLevel === 'light' ? 'bg-green-500' :
                  route.congestionLevel === 'moderate' ? 'bg-yellow-500' :
                  route.congestionLevel === 'heavy' ? 'bg-orange-500' :
                  'bg-red-500'
                }`}
                style={{
                  width: `${
                    route.congestionLevel === 'light' ? 25 :
                    route.congestionLevel === 'moderate' ? 50 :
                    route.congestionLevel === 'heavy' ? 75 : 100
                  }%`
                }}
              />
            </div>

            {route.alternativeReason && (
              <div className="mt-2 pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-600">{route.alternativeReason}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RouteRecommendations;