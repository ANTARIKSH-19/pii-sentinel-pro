import React, { useEffect, useState } from 'react';
import StatCard from '../components/StatCard.jsx';
import { LayoutDashboard, Users, Shield, FileText, Clock } from 'lucide-react';
import { getAnalytics } from '../services/api.js';

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAnalytics()
      .then((data) => setSummary(data))
      .catch((e) => setError(e.message));
  }, []);

  // For demo we fallback to zeros if data not yet loaded
  const stats = summary || {
    total_sessions: 0,
    total_events: 0,
    entity_counts: { email: 0, phone: 0, ip: 0, pan: 0, aadhaar: 0, credit_card: 0 },
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-100">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Sessions"
          value={stats.total_sessions}
          icon={LayoutDashboard}
          color="indigo"
        />
        <StatCard
          title="Events"
          value={stats.total_events}
          icon={Users}
          color="violet"
        />
        <StatCard
          title="Emails detected"
          value={stats.entity_counts.email || 0}
          icon={FileText}
          color="green"
        />
        <StatCard
          title="Phones detected"
          value={stats.entity_counts.phone || 0}
          icon={Clock}
          color="orange"
        />
        {/* add more cards as needed */}
      </div>
      {error && <p className="text-red-400">Error loading analytics: {error}</p>}
    </div>
  );
}

export default Dashboard;
