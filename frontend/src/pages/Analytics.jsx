import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getAnalytics } from '../services/api.js';
import { LayoutDashboard } from 'lucide-react';

function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAnalytics()
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  const pieData = data
    ? Object.entries(data.entity_counts || {}).map(([key, value]) => ({ name: key, value }))
    : [];
  const colors = ['#4f46e5', '#7c3aed', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-100">Detection Analytics</h2>
      {error && <p className="text-red-400">{error}</p>}
      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="w-full h-64">
            <ResponsiveContainer>
              <BarChart data={Object.entries(data.entity_counts || {}).map(([k, v]) => ({ name: k, count: v }))}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label>
                  {pieData.map((_, idx) => (
                    <Cell key={`cell-${idx}`} fill={colors[idx % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export default Analytics;
