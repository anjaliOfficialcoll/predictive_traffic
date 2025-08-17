import React from 'react';
import { AlertTriangle, Construction, Car, Cloud } from 'lucide-react';
import { TrafficAlert, UserIncidentReport } from '../types/traffic';

interface AlertPanelProps {
  alerts: TrafficAlert[];
  incidentReports?: UserIncidentReport[];
  onAlertDismiss?: (alertId: string) => void;
}

const AlertPanel: React.FC<AlertPanelProps> = ({ alerts, incidentReports = [], onAlertDismiss }) => {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'accident': return <Car className="w-5 h-5" />;
      case 'construction': return <Construction className="w-5 h-5" />;
      case 'weather': return <Cloud className="w-5 h-5" />;
      default: return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'border-l-blue-500 bg-blue-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'high': return 'border-l-orange-500 bg-orange-50';
      case 'critical': return 'border-l-red-500 bg-red-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-lg">Traffic Alerts</h3>
      
      {/* User Incident Reports Section */}
      {incidentReports.length > 0 && (
        <div className="mb-6">
          <h4 className="font-medium text-md mb-3 flex items-center">
            <span className="mr-2">📱</span>
            Recent User Reports
          </h4>
          <div className="space-y-2">
            {incidentReports.slice(0, 3).map((report) => (
              <div
                key={report.id}
                className="border-l-4 border-l-blue-500 bg-blue-50 p-3 rounded-r-lg"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium capitalize text-sm">{report.type.replace('_', ' ')}</span>
                  <span className="text-xs text-gray-500">{report.timestamp.toLocaleTimeString()}</span>
                </div>
                <p className="text-sm font-medium text-gray-700 mb-1">{report.location}</p>
                <p className="text-sm text-gray-600">{report.description}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-xs text-gray-500">By: {report.userName}</span>
                  <span className="text-xs">👍 {report.upvotes}</span>
                  {report.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Verified</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {alerts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <AlertTriangle className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No active alerts</p>
        </div>
      ) : (
        alerts.map((alert) => (
          <div
            key={alert.id}
            className={`border-l-4 p-4 rounded-r-lg ${getSeverityColor(alert.severity)} transition-all hover:shadow-md`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium capitalize">{alert.type}</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                      alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                      alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-900 mb-1">{alert.location}</p>
                  <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Reported: {formatTime(alert.timestamp)}</span>
                    <span>Source: {alert.detectedBy.replace('_', ' ')}</span>
                    {alert.aiProcessed && (
                      <span className="px-1 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">AI Processed</span>
                    )}
                    {alert.estimatedClearTime && (
                      <span>Est. Clear: {formatTime(alert.estimatedClearTime)}</span>
                    )}
                  </div>
                </div>
              </div>
              {onAlertDismiss && (
                <button
                  onClick={() => onAlertDismiss(alert.id)}
                  className="text-gray-400 hover:text-gray-600 ml-2"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AlertPanel;