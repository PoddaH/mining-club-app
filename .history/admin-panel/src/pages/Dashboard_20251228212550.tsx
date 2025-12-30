import React, { useEffect, useState } from 'react';
import { Users, Zap, Wallet, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeMiners: 0,
    totalHashRate: 0,
    revenue: 0,
  });

  useEffect(() => {
    // In a real app, these would be aggregated queries or a dedicated stats table
    // For now, we'll mock some of the aggregation logic or fetch simple counts
    const fetchStats = async () => {
      const { count: userCount } = await supabase.from('users').select('*', { count: 'exact', head: true });
      const { count: activeCount } = await supabase.from('mining_sessions').select('*', { count: 'exact', head: true }).eq('status', 'active');
      
      setStats({
        totalUsers: userCount || 0,
        activeMiners: activeCount || 0,
        totalHashRate: 452.5, // Mock data for demo
        revenue: 12450.00, // Mock data for demo
      });
    };

    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Active Miners', value: stats.activeMiners, icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { label: 'Network Hash Rate', value: `${stats.totalHashRate} PH/s`, icon: Activity, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Total Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: Wallet, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="glass-card p-6 flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center border border-white/5`}>
                <Icon className={stat.color} size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Recent Registrations</h3>
          <div className="space-y-4">
            {/* Placeholder for list */}
            <div className="text-gray-400 text-sm text-center py-8">
              Loading recent user data...
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">System Health</h3>
          <div className="space-y-4">
             <div className="flex items-center justify-between p-4 bg-surface/30 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-gray-300">Database Connection</span>
                </div>
                <span className="text-green-400 text-sm font-medium">Stable</span>
             </div>
             <div className="flex items-center justify-between p-4 bg-surface/30 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-gray-300">Mining Engine</span>
                </div>
                <span className="text-green-400 text-sm font-medium">Operational</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Icon component helper
function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}