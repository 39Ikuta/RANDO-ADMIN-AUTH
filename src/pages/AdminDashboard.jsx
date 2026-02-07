import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { UserCard } from '../components/UserCard';
import { StatsGrid } from '../components/StatsGrid';
import { SystemStatus } from '../components/SystemStatus';
import { Users, Shield, Activity, AlertTriangle } from 'lucide-react';

// Mock user data
const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'user@example.com',
    role: 'user',
    lastLogin: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    simCount: 3,
    status: 'active'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    simCount: 1,
    status: 'active'
  },
  {
    id: '3',
    name: 'Bob Wilson',
    email: 'bob@example.com',
    role: 'user',
    lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    simCount: 0,
    status: 'inactive'
  }
];

export function AdminDashboard() {
  const [users, setUsers] = useState(mockUsers);

  const activeUsers = users.filter(user => user.status === 'active');
  const totalSIMs = users.reduce((sum, user) => sum + user.simCount, 0);

  const stats = [
    {
      label: 'Total Users',
      value: users.length.toString(),
      icon: Users,
      color: 'blue'
    },
    {
      label: 'Active Users',
      value: activeUsers.length.toString(),
      icon: Activity,
      color: 'emerald'
    },
    {
      label: 'Total SIMs',
      value: totalSIMs.toString(),
      icon: Shield,
      color: 'orange'
    },
    {
      label: 'System Alerts',
      value: '2',
      icon: AlertTriangle,
      color: 'red'
    }
  ];

  return (
    <Layout title="Admin Dashboard">
      <div className="space-y-8">
        <StatsGrid stats={stats} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">User Management</h3>
              <div className="space-y-4">
                {users.map((user) => (
                  <UserCard key={user.id} user={user} />
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <SystemStatus />
          </div>
        </div>
      </div>
    </Layout>
  );
}