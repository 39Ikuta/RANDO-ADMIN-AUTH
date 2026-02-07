import React from 'react';
import { User, Clock, Smartphone, MoreVertical } from 'lucide-react';

export function UserCard({ user }) {
  const getTimeAgo = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-white hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-100 rounded-full">
            <User className="h-5 w-5 text-gray-600" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900">{user.name}</h4>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`px-2 py-1 text-xs font-semibold rounded-full ${
            user.status === 'active' 
              ? 'bg-emerald-100 text-emerald-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {user.status}
          </div>
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreVertical className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center space-x-2 text-gray-600">
          <Clock className="h-4 w-4" />
          <span>Last login: {getTimeAgo(user.lastLogin)}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <Smartphone className="h-4 w-4" />
          <span>{user.simCount} SIM cards</span>
        </div>
      </div>
    </div>
  );
}