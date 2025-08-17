import React, { useState } from 'react';
import { 
  Settings, 
  Play, 
  Pause, 
  RotateCcw, 
  Monitor, 
  Zap, 
  Clock, 
  User,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Wrench
} from 'lucide-react';
import { LiveControlSystem, ControlAction } from '../types/traffic';

interface LiveControlPanelProps {
  controlSystems: LiveControlSystem[];
  onControlAction?: (systemId: string, action: string, parameters: any) => void;
}

const LiveControlPanel: React.FC<LiveControlPanelProps> = ({ 
  controlSystems, 
  onControlAction 
}) => {
  const [selectedSystem, setSelectedSystem] = useState<LiveControlSystem | null>(null);
  const [controlMode, setControlMode] = useState<'manual' | 'auto'>('auto');

  const getSystemIcon = (type: string) => {
    switch (type) {
      case 'traffic_light': return <Zap className="w-5 h-5" />;
      case 'variable_message_sign': return <Monitor className="w-5 h-5" />;
      case 'ramp_meter': return <Clock className="w-5 h-5" />;
      case 'lane_control': return <Settings className="w-5 h-5" />;
      default: return <Settings className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-gray-600 bg-gray-100';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'inactive': return <Pause className="w-4 h-4" />;
      case 'maintenance': return <Wrench className="w-4 h-4" />;
      case 'error': return <XCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const handleControlAction = (action: string, parameters: any) => {
    if (selectedSystem && onControlAction) {
      onControlAction(selectedSystem.id, action, parameters);
    }
  };

  const activeDevices = controlSystems.filter(s => s.status === 'active').length;
  const remoteControlled = controlSystems.filter(s => s.isRemoteControlled).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Settings className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Live Control Center</h3>
            <p className="text-sm text-gray-600">Real-time traffic infrastructure control</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{activeDevices}/{controlSystems.length}</div>
            <div className="text-sm text-gray-600">Active Devices</div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setControlMode('auto')}
              className={`px-3 py-1 rounded-full text-sm ${
                controlMode === 'auto' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Auto
            </button>
            <button
              onClick={() => setControlMode('manual')}
              className={`px-3 py-1 rounded-full text-sm ${
                controlMode === 'manual' 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Manual
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Control Systems List */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="font-semibold text-gray-900">Control Systems</h4>
          <div className="space-y-2">
            {controlSystems.map((system) => (
              <div
                key={system.id}
                className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                  selectedSystem?.id === system.id 
                    ? 'border-blue-300 bg-blue-50' 
                    : 'border-gray-200 bg-white'
                }`}
                onClick={() => setSelectedSystem(system)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      system.status === 'active' ? 'bg-green-100' :
                      system.status === 'maintenance' ? 'bg-yellow-100' :
                      system.status === 'error' ? 'bg-red-100' : 'bg-gray-100'
                    }`}>
                      {getSystemIcon(system.type)}
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900">{system.name}</h5>
                      <p className="text-sm text-gray-600 capitalize">
                        {system.type.replace('_', ' ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {system.isRemoteControlled && (
                      <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                        Remote
                      </span>
                    )}
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getStatusColor(system.status)}`}>
                      {getStatusIcon(system.status)}
                      <span className="capitalize">{system.status}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Location:</span>
                    <span className="ml-1 font-medium">{system.location}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Action:</span>
                    <span className="ml-1 font-medium">
                      {system.lastControlAction.toLocaleTimeString()}
                    </span>
                  </div>
                </div>

                {/* Current Settings */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {system.currentSettings.cycleTime && (
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="text-gray-500">Cycle Time:</span>
                        <span className="ml-1 font-medium">{system.currentSettings.cycleTime}s</span>
                      </div>
                    )}
                    {system.currentSettings.message && (
                      <div className="bg-gray-50 p-2 rounded col-span-2">
                        <span className="text-gray-500">Message:</span>
                        <span className="ml-1 font-medium">{system.currentSettings.message}</span>
                      </div>
                    )}
                    {system.currentSettings.meteringRate && (
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="text-gray-500">Rate:</span>
                        <span className="ml-1 font-medium">{system.currentSettings.meteringRate}/min</span>
                      </div>
                    )}
                    {system.currentSettings.laneStatus && (
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="text-gray-500">Lane:</span>
                        <span className="ml-1 font-medium capitalize">{system.currentSettings.laneStatus}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Control Panel */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Control Panel</h4>
          
          {selectedSystem ? (
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-4">
                {getSystemIcon(selectedSystem.type)}
                <h5 className="font-medium">{selectedSystem.name}</h5>
              </div>

              {controlMode === 'manual' && selectedSystem.status === 'active' && (
                <div className="space-y-3">
                  {selectedSystem.type === 'traffic_light' && (
                    <>
                      <button
                        onClick={() => handleControlAction('extend_green', { duration: 30 })}
                        className="w-full px-3 py-2 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors"
                      >
                        <Play className="w-4 h-4 inline mr-2" />
                        Extend Green Phase
                      </button>
                      <button
                        onClick={() => handleControlAction('force_red', { duration: 60 })}
                        className="w-full px-3 py-2 bg-red-100 text-red-800 rounded-lg hover:bg-red-200 transition-colors"
                      >
                        <Pause className="w-4 h-4 inline mr-2" />
                        Force Red Phase
                      </button>
                    </>
                  )}

                  {selectedSystem.type === 'variable_message_sign' && (
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Enter message..."
                        className="w-full px-3 py-2 border rounded-lg"
                      />
                      <button
                        onClick={() => handleControlAction('update_message', { message: 'CUSTOM MESSAGE' })}
                        className="w-full px-3 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors"
                      >
                        <Monitor className="w-4 h-4 inline mr-2" />
                        Update Message
                      </button>
                    </div>
                  )}

                  <button
                    onClick={() => handleControlAction('reset', {})}
                    className="w-full px-3 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 inline mr-2" />
                    Reset to Default
                  </button>
                </div>
              )}

              {controlMode === 'auto' && (
                <div className="text-center py-4 text-gray-500">
                  <Settings className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">System in Auto Mode</p>
                  <p className="text-xs">AI managing traffic flow</p>
                </div>
              )}

              {selectedSystem.status !== 'active' && (
                <div className="text-center py-4 text-gray-500">
                  <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">System Unavailable</p>
                  <p className="text-xs">Status: {selectedSystem.status}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-gray-50 p-8 rounded-lg text-center text-gray-500">
              <Settings className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Select a system to control</p>
            </div>
          )}

          {/* Recent Actions */}
          <div className="bg-white p-4 rounded-lg border">
            <h5 className="font-medium mb-3">Recent Actions</h5>
            <div className="space-y-2">
              {selectedSystem?.controlHistory.slice(0, 3).map((action) => (
                <div key={action.id} className="flex items-center space-x-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${
                    action.result === 'success' ? 'bg-green-500' :
                    action.result === 'failed' ? 'bg-red-500' : 'bg-yellow-500'
                  }`} />
                  <div className="flex-1">
                    <p className="font-medium">{action.action}</p>
                    <p className="text-gray-500 text-xs">
                      {action.timestamp.toLocaleTimeString()} by {action.operator}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Overview */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border">
        <h4 className="font-semibold text-gray-900 mb-3">System Overview</h4>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{remoteControlled}</div>
            <div className="text-sm text-gray-600">Remote Controlled</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">98.5%</div>
            <div className="text-sm text-gray-600">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">1.2s</div>
            <div className="text-sm text-gray-600">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">24/7</div>
            <div className="text-sm text-gray-600">Monitoring</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveControlPanel;