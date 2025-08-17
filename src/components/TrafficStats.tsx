import React from 'react';
import { TrendingUp, TrendingDown, Activity, Clock } from 'lucide-react';

interface TrafficStatsProps {
  stats: {
    averageSpeed: number;
    totalIncidents: number;
    peakHour: string;
    congestionTrend: 'up' | 'down' | 'stable';
  };
}

const TrafficStats: React.FC<TrafficStatsProps> = ({ stats }) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-5 h-5 text-red-500" />;
      case 'down': return <TrendingDown className="w-5 h-5 text-green-500" />;
      default: return <Activity className="w-5 h-5 text-blue-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-red-600 bg-red-50';
      case 'down': return 'text-green-600 bg-green-50';
      default: return 'text-blue-600 bg-blue-50';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Average Speed</p>
            <p className="text-2xl font-bold text-gray-900">{stats.averageSpeed} mph</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-full">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Active Incidents</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalIncidents}</p>
          </div>
          <div className="p-3 bg-orange-50 rounded-full">
            <Activity className="w-6 h-6 text-orange-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Peak Hour</p>
            <p className="text-2xl font-bold text-gray-900">{stats.peakHour}</p>
          </div>
          <div className="p-3 bg-purple-50 rounded-full">
            <Clock className="w-6 h-6 text-purple-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Congestion Trend</p>
            <p className={`text-sm font-medium capitalize px-2 py-1 rounded-full ${getTrendColor(stats.congestionTrend)}`}>
              {stats.congestionTrend}
            </p>
          </div>
          <div className={`p-3 rounded-full ${getTrendColor(stats.congestionTrend)}`}>
            {getTrendIcon(stats.congestionTrend)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficStats;