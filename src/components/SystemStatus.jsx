import React from 'react';
import { Server, Database, Wifi, AlertTriangle, CheckCircle } from 'lucide-react';

export function SystemStatus() {
  const systemMetrics = [
    { name: 'API Server', status: 'online', icon: Server, color: 'emerald' },
    { name: 'Database', status: 'online', icon: Database, color: 'emerald' },
    { name: 'Network', status: 'online', icon: Wifi, color: 'emerald' },
    { name: 'Tracking Service', status: 'warning', icon: AlertTriangle, color: 'yellow' }
  ];

  const alerts = [
    { id: 1, message: 'High data usage detected for SIM +1-555-123-4567', time: '5 min ago', severity: 'warning' },
    { id: 2, message: 'New user registration: Jane Smith', time: '15 min ago', severity: 'info' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">System Status</h3>
        <div className="space-y-3">
          {systemMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon className={`h-4 w-4 ${
                    metric.color === 'emerald' ? 'text-emerald-600' : 'text-yellow-600'
                  }`} />
                  <span className="text-sm font-medium text-gray-700">{metric.name}</span>
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-semibold ${
                  metric.status === 'online' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {metric.status === 'online' ? (
                    <CheckCircle className="h-3 w-3" />
                  ) : (
                    <AlertTriangle className="h-3 w-3" />
                  )}
                  <span>{metric.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertTriangle className={`h-4 w-4 mt-0.5 ${
                  alert.severity === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}