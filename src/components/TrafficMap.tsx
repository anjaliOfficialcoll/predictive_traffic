import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { TrafficData, UserIncidentReport } from '../types/traffic';

interface TrafficMapProps {
  trafficData: TrafficData[];
  incidentReports?: UserIncidentReport[];
  onLocationSelect?: (location: TrafficData) => void;
}

const TrafficMap: React.FC<TrafficMapProps> = ({ trafficData, incidentReports = [], onLocationSelect }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const getCongestionColor = (level: string) => {
    switch (level) {
      case 'light': return '#22c55e';
      case 'moderate': return '#eab308';
      case 'heavy': return '#f97316';
      case 'severe': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case 'accident': return '🚗';
      case 'construction': return '🚧';
      case 'road_closure': return '🚫';
      case 'weather': return '🌧️';
      default: return '⚠️';
    }
  };

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    mapInstanceRef.current = L.map(mapRef.current).setView([40.7128, -74.0060], 12);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(mapInstanceRef.current);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapInstanceRef.current?.removeLayer(layer);
      }
    });

    // Add traffic markers
    trafficData.forEach((traffic) => {
      const marker = L.circleMarker([traffic.coordinates[0], traffic.coordinates[1]], {
        radius: 12,
        fillColor: getCongestionColor(traffic.congestionLevel),
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      });

      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-semibold">${traffic.location}</h3>
          <p class="text-sm">Speed: ${traffic.speed} mph</p>
          <p class="text-sm">Congestion: ${traffic.congestionLevel}</p>
          <p class="text-sm">Predicted: ${traffic.predictedCongestion}</p>
          <p class="text-sm">IoT Sensor: ${traffic.iotSensorId}</p>
          <p class="text-sm">AI Confidence: ${(traffic.aiConfidence * 100).toFixed(0)}%</p>
          ${traffic.signalOptimization ? `
            <div class="mt-2 pt-2 border-t">
              <p class="text-xs font-semibold">Signal Optimization:</p>
              <p class="text-xs">Current: ${traffic.signalOptimization.currentCycle}s</p>
              <p class="text-xs">Optimized: ${traffic.signalOptimization.optimizedCycle}s</p>
              <p class="text-xs">Efficiency: ${(traffic.signalOptimization.efficiency * 100).toFixed(0)}%</p>
            </div>
          ` : ''}
        </div>
      `);

      marker.on('click', () => {
        onLocationSelect?.(traffic);
      });

      marker.addTo(mapInstanceRef.current!);
    });

    // Add incident report markers
    incidentReports.forEach((report) => {
      const incidentMarker = L.marker([report.coordinates[0], report.coordinates[1]], {
        icon: L.divIcon({
          html: `<div style="background: #ef4444; color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">${getIncidentIcon(report.type)}</div>`,
          className: 'custom-incident-marker',
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        })
      });

      incidentMarker.bindPopup(`
        <div class="p-3 max-w-xs">
          <div class="flex items-center space-x-2 mb-2">
            <span class="text-lg">${getIncidentIcon(report.type)}</span>
            <h3 class="font-semibold capitalize">${report.type.replace('_', ' ')}</h3>
            ${report.verified ? '<span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Verified</span>' : ''}
          </div>
          <p class="text-sm font-medium mb-1">${report.location}</p>
          <p class="text-sm text-gray-600 mb-2">${report.description}</p>
          ${report.photo ? `<img src="${report.photo}" alt="Incident" class="w-full h-20 object-cover rounded mb-2">` : ''}
          <div class="flex items-center justify-between text-xs text-gray-500">
            <span>By: ${report.userName}</span>
            <span>${report.timestamp.toLocaleTimeString()}</span>
          </div>
          <div class="flex items-center space-x-2 mt-2">
            <span class="text-xs">👍 ${report.upvotes}</span>
            <span class="text-xs">👎 ${report.downvotes}</span>
            ${report.hashtags.map(tag => `<span class="text-xs bg-blue-100 text-blue-800 px-1 py-0.5 rounded">${tag}</span>`).join('')}
          </div>
        </div>
      `);

      incidentMarker.addTo(mapInstanceRef.current!);
    });
  }, [trafficData, incidentReports, onLocationSelect]);

  return (
    <div className="relative h-full">
      <div ref={mapRef} className="h-full rounded-lg" />
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg">
        <h4 className="font-semibold text-sm mb-2">Traffic Legend</h4>
        <div className="space-y-1">
          <div className="flex items-center text-xs">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
            Light Traffic
          </div>
          <div className="flex items-center text-xs">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
            Moderate Traffic
          </div>
          <div className="flex items-center text-xs">
            <div className="w-3 h-3 rounded-full bg-orange-500 mr-2"></div>
            Heavy Traffic
          </div>
          <div className="flex items-center text-xs">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
            Severe Traffic
          </div>
          <div className="border-t pt-2 mt-2">
            <h5 className="font-semibold text-xs mb-1">User Reports</h5>
            <div className="flex items-center text-xs">
              <span className="mr-2">🚨</span>
              Incident Reports
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficMap;