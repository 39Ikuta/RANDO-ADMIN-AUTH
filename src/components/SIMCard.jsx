import React from 'react';
import { Smartphone, MapPin, Battery, Wifi, Clock } from 'lucide-react';

export function SIMCard({ sim, isSelected, onSelect }) {
  const getBatteryColor = (level) => {
    if (level > 50) return 'text-emerald-500';
    if (level > 20) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div 
      className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
        isSelected 
          ? 'border-blue-500 bg-blue-50 shadow-md' 
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
      }`}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Smartphone className="h-5 w-5 text-gray-600" />
          <span className="font-medium text-gray-900">{sim.phoneNumber}</span>
        </div>
        <div className={`px-2 py-1 text-xs font-semibold rounded-full ${
          sim.status === 'active' 
            ? 'bg-emerald-100 text-emerald-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {sim.status}
        </div>
      </div>
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <Wifi className="h-4 w-4" />
          <span>{sim.carrier}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4" />
          <span className="truncate">{sim.location.address}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Battery className={`h-4 w-4 ${getBatteryColor(sim.batteryLevel)}`} />
          <span>{sim.batteryLevel}%</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4" />
          <span>{getTimeAgo(sim.lastSeen)}</span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-xs text-gray-500">
          Data usage: <span className="font-medium">{sim.dataUsage} GB</span>
        </div>
      </div>
    </div>
  );
}