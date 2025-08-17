import React from 'react';
import { Brain, Cpu, Database, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import { AIAnalytics } from '../types/traffic';

interface AIAnalyticsPanelProps {
  analytics: AIAnalytics;
}

const AIAnalyticsPanel: React.FC<AIAnalyticsPanelProps> = ({ analytics }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg">
          <Brain className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">AI Analytics Engine</h3>
          <p className="text-sm text-gray-600">Real-time machine learning insights</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-gray-900">Prediction Accuracy</span>
            </div>
            <div className="flex items-center space-x-1">
              {analytics.realTimeProcessing ? (
                <CheckCircle className="w-4 h-4 text-green-500" />
              ) : (
                <AlertCircle className="w-4 h-4 text-yellow-500" />
              )}
            </div>
          </div>
          <div className="text-2xl font-bold text-purple-600 mb-1">
            {(analytics.predictionAccuracy * 100).toFixed(1)}%
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${analytics.predictionAccuracy * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border">
          <div className="flex items-center space-x-2 mb-2">
            <Database className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-900">Data Processing</span>
          </div>
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {analytics.dataPointsProcessed.toLocaleString()}
          </div>
          <p className="text-sm text-gray-600">Data points processed today</p>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="w-5 h-5 text-green-600" />
            <span className="font-medium text-gray-900">Active Models</span>
          </div>
          <div className="text-2xl font-bold text-green-600 mb-1">
            {analytics.modelsRunning}
          </div>
          <p className="text-sm text-gray-600">ML models running</p>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border">
          <div className="flex items-center space-x-2 mb-2">
            <Brain className="w-5 h-5 text-orange-600" />
            <span className="font-medium text-gray-900">Optimizations</span>
          </div>
          <div className="text-2xl font-bold text-orange-600 mb-1">
            {analytics.optimizationsSuggested}
          </div>
          <p className="text-sm text-gray-600">Suggested today</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border">
        <h4 className="font-semibold text-gray-900 mb-3">AI Model Performance</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Traffic Flow Prediction</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }} />
              </div>
              <span className="text-sm font-medium">92%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Congestion Detection</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }} />
              </div>
              <span className="text-sm font-medium">87%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Route Optimization</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }} />
              </div>
              <span className="text-sm font-medium">94%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Incident Prediction</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '78%' }} />
              </div>
              <span className="text-sm font-medium">78%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalyticsPanel;