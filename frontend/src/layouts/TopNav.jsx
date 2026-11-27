import React from 'react';
import { Bell, ShieldCheck, Info } from 'lucide-react';

function TopNav() {
  return (
    <header className="flex items-center justify-between bg-navy p-2 shadow-md">
      <h1 className="text-lg font-semibold text-gray-100">PII Sentinel Pro</h1>
      <div className="flex items-center space-x-4">
        <button className="p-1 rounded hover:bg-indigo-600" title="Search">
          <Info size={20} className="text-gray-200" />
        </button>
        <button className="p-1 rounded hover:bg-indigo-600" title="Notifications">
          <Bell size={20} className="text-gray-200" />
        </button>
        <button className="p-1 rounded hover:bg-indigo-600" title="Privacy status">
          <ShieldCheck size={20} className="text-green-400" />
        </button>
      </div>
    </header>
  );
}

export default TopNav;
