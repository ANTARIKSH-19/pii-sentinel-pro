import React from 'react';
import { DollarSign, FileText, AlertTriangle } from 'lucide-react';

function StatCard({ title, value, icon, color }) {
  const Icon = icon;
  return (
    <div className="flex items-center p-4 bg-gray-800 rounded-lg shadow-md">
      <div className={`p-2 rounded ${color} bg-opacity-20`}>
        <Icon size={24} className={`text-${color}`} />
      </div>
      <div className="ml-4">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-xl font-semibold text-gray-100">{value}</p>
      </div>
    </div>
  );
}

export default StatCard;
