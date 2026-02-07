import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { SIMCard } from '../components/SIMCard';
import { StatsGrid } from '../components/StatsGrid';
import { Smartphone, Activity, Clock } from 'lucide-react';

export function Dashboard() {
  const [selectedSIM, setSelectedSIM] = useState(null);
  const [sims] = useState([
    {
      id: '1',
      phoneNumber: '+1 (555) 123-4567',
      carrier: 'AT&T',
      status: 'active',
      location: { lat: 40.7128, lng: -74.006, address: 'New York, NY' },
      lastSeen: new Date(Date.now() - 5 * 60 * 1000),
      dataUsage: 2.4,
      batteryLevel: 85
    },
    {
      id: '2',
      phoneNumber: '+1 (555) 987-6543',
      carrier: 'Verizon',
      status: 'active',
      location: { lat: 34.0522, lng: -118.2437, address: 'Los Angeles, CA' },
      lastSeen: new Date(Date.now() - 12 * 60 * 1000),
      dataUsage: 1.8,
      batteryLevel: 42
    },
    {
      id: '3',
      phoneNumber: '+1 (555) 456-7890',
      carrier: 'T-Mobile',
      status: 'inactive',
      location: { lat: 41.8781, lng: -87.6298, address: 'Chicago, IL' },
      lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000),
      dataUsage: 0.0,
      batteryLevel: 15
    }
  ]);

  const activeSIMs = sims.filter(sim => sim.status === 'active');
  const totalDataUsage = sims.reduce((sum, sim) => sum + sim.dataUsage, 0);

  const stats = [
    {
      label: 'Total SIMs',
      value: sims.length.toString(),
      icon: Smartphone,
      color: 'blue'
    },
    {
      label: 'Active SIMs',
      value: activeSIMs.length.toString(),
      icon: Activity,
      color: 'emerald'
    },
    {
      label: 'Data Usage (GB)',
      value: totalDataUsage.toFixed(1),
      icon: Clock,
      color: 'purple'
    }
  ];

  const dashboardContent = (
    <div className="space-y-8">
      <StatsGrid stats={stats} />
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your SIM Cards</h3>
        <div className="space-y-4">
          {sims.map((sim) => (
            <SIMCard
              key={sim.id}
              sim={sim}
              isSelected={selectedSIM === sim.id}
              onSelect={() => setSelectedSIM(sim.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Layout title="SIM Tracking Dashboard">
      {dashboardContent}
    </Layout>
  );
} 