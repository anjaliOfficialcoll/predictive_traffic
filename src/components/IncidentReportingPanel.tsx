import React, { useState, useRef } from 'react';
import { 
  Camera, 
  MapPin, 
  Send, 
  X, 
  AlertTriangle, 
  Car, 
  Construction, 
  Zap,
  Hash,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Eye,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { UserIncidentReport } from '../types/traffic';
import { useAuth } from '../contexts/AuthContext';

interface IncidentReportingPanelProps {
  reports: UserIncidentReport[];
  onSubmitReport: (report: Omit<UserIncidentReport, 'id' | 'timestamp' | 'verified' | 'upvotes' | 'downvotes'>) => void;
  onVoteReport: (reportId: string, vote: 'up' | 'down') => void;
}

const IncidentReportingPanel: React.FC<IncidentReportingPanelProps> = ({ 
  reports, 
  onSubmitReport, 
  onVoteReport 
}) => {
  const { user } = useAuth();
  const [isReporting, setIsReporting] = useState(false);
  const [reportForm, setReportForm] = useState({
    type: 'traffic_jam' as const,
    description: '',
    location: '',
    hashtags: '',
    photo: null as File | null
  });
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const incidentTypes = [
    { id: 'traffic_jam', label: 'Traffic Jam', icon: Car, color: 'text-orange-600 bg-orange-100' },
    { id: 'accident', label: 'Accident', icon: AlertTriangle, color: 'text-red-600 bg-red-100' },
    { id: 'roadblock', label: 'Roadblock', icon: Construction, color: 'text-yellow-600 bg-yellow-100' },
    { id: 'hazard', label: 'Road Hazard', icon: Zap, color: 'text-purple-600 bg-purple-100' },
    { id: 'construction', label: 'Construction', icon: Construction, color: 'text-blue-600 bg-blue-100' }
  ];

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setReportForm(prev => ({ ...prev, photo: file }));
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportForm.description || !reportForm.location) return;

    const hashtags = reportForm.hashtags
      .split(' ')
      .filter(tag => tag.startsWith('#'))
      .map(tag => tag.toLowerCase());

    // Mock coordinates - in real app, would use geocoding
    const mockCoordinates: [number, number] = [
      40.7128 + (Math.random() - 0.5) * 0.1,
      -74.0060 + (Math.random() - 0.5) * 0.1
    ];

    onSubmitReport({
      userId: user?.id || 'anonymous',
      userName: user?.name || 'Anonymous User',
      userAvatar: user?.avatar,
      type: reportForm.type,
      description: reportForm.description,
      photo: photoPreview || undefined,
      location: reportForm.location,
      coordinates: mockCoordinates,
      hashtags,
      status: 'active'
    });

    // Reset form
    setReportForm({
      type: 'traffic_jam',
      description: '',
      location: '',
      hashtags: '',
      photo: null
    });
    setPhotoPreview(null);
    setIsReporting(false);
  };

  const getIncidentIcon = (type: string) => {
    const incidentType = incidentTypes.find(t => t.id === type);
    if (!incidentType) return AlertTriangle;
    return incidentType.icon;
  };

  const getIncidentColor = (type: string) => {
    const incidentType = incidentTypes.find(t => t.id === type);
    return incidentType?.color || 'text-gray-600 bg-gray-100';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-red-600 bg-red-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'investigating': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return AlertCircle;
      case 'resolved': return CheckCircle;
      case 'investigating': return Eye;
      default: return AlertCircle;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-red-100 rounded-lg">
            <Camera className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Incident Reporting</h3>
            <p className="text-sm text-gray-600">Report traffic incidents with photos and location tags</p>
          </div>
        </div>
        <button
          onClick={() => setIsReporting(true)}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
        >
          <Camera className="w-4 h-4" />
          <span>Report Incident</span>
        </button>
      </div>

      {/* Report Form Modal */}
      {isReporting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold">Report Traffic Incident</h4>
                <button
                  onClick={() => setIsReporting(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Incident Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Incident Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {incidentTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setReportForm(prev => ({ ...prev, type: type.id as any }))}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            reportForm.type === type.id
                              ? 'border-red-300 bg-red-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-1 ${type.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="text-xs font-medium text-center">{type.label}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Photo Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Photo (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    {photoPreview ? (
                      <div className="relative">
                        <img
                          src={photoPreview}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setPhotoPreview(null);
                            setReportForm(prev => ({ ...prev, photo: null }));
                          }}
                          className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-sm text-blue-600 hover:text-blue-700"
                        >
                          Click to upload photo
                        </button>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={reportForm.location}
                      onChange={(e) => setReportForm(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="e.g., Anna Salai near Landmark Mall"
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={reportForm.description}
                    onChange={(e) => setReportForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the incident in detail..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Hashtags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location Tags
                  </label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={reportForm.hashtags}
                      onChange={(e) => setReportForm(prev => ({ ...prev, hashtags: e.target.value }))}
                      placeholder="e.g., #AnnaSalai #Chennai #TrafficJam"
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Add hashtags to help others find this location (e.g., #AnnaSalai)
                  </p>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsReporting(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Report</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Recent Reports */}
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900">Recent Incident Reports</h4>
        <div className="space-y-3">
          {reports.map((report) => {
            const Icon = getIncidentIcon(report.type);
            const StatusIcon = getStatusIcon(report.status);
            
            return (
              <div key={report.id} className="bg-white p-4 rounded-lg border hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {report.userAvatar ? (
                      <img
                        src={report.userAvatar}
                        alt={report.userName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {report.userName.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">{report.userName}</span>
                        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getIncidentColor(report.type)}`}>
                          <Icon className="w-3 h-3" />
                          <span className="capitalize">{report.type.replace('_', ' ')}</span>
                        </div>
                        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getStatusColor(report.status)}`}>
                          <StatusIcon className="w-3 h-3" />
                          <span className="capitalize">{report.status}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{report.timestamp.toLocaleTimeString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700">{report.location}</span>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                    
                    {report.photo && (
                      <div className="mb-3">
                        <img
                          src={report.photo}
                          alt="Incident"
                          className="w-full max-w-xs h-32 object-cover rounded-lg"
                        />
                      </div>
                    )}
                    
                    {report.hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {report.hashtags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => onVoteReport(report.id, 'up')}
                        className="flex items-center space-x-1 text-sm text-gray-500 hover:text-green-600"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>{report.upvotes}</span>
                      </button>
                      <button
                        onClick={() => onVoteReport(report.id, 'down')}
                        className="flex items-center space-x-1 text-sm text-gray-500 hover:text-red-600"
                      >
                        <ThumbsDown className="w-4 h-4" />
                        <span>{report.downvotes}</span>
                      </button>
                      {report.verified && (
                        <div className="flex items-center space-x-1 text-sm text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span>Verified</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default IncidentReportingPanel;