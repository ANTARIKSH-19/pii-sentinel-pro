import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LayoutDashboard, FileText, Settings, BarChart2, Shield, ClipboardList, User, LogOut, Search, PenTool } from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { to: '/scanner', label: 'PII Scanner', icon: <Search size={20} /> },
  { to: '/upload', label: 'Document Upload', icon: <FileText size={20} /> },
  { to: '/redaction', label: 'Redaction Studio', icon: <PenTool size={20} /> },
  { to: '/analytics', label: 'Detection Analytics', icon: <BarChart2 size={20} /> },
  { to: '/audit', label: 'Audit Center', icon: <ClipboardList size={20} /> },
  { to: '/privacy', label: 'Privacy Center', icon: <Shield size={20} /> },
  { to: '/settings', label: 'Settings', icon: <Settings size={20} /> },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-navy text-gray-100 flex flex-col justify-between p-4">
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center p-2 rounded hover:bg-indigo-600 ${isActive ? 'bg-indigo-700' : ''}`
            }
          >
            <span className="mr-3">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <footer className="mt-4 text-xs text-gray-400">
        <div className="flex justify-between items-center">
          <span>✅ Local</span>
          <span>v0.1.0</span>
        </div>
        <div className="mt-2 flex items-center">
          <User size={16} className="mr-1" />
          <span>Profile</span>
        </div>
      </footer>
    </aside>
  );
}

export default Sidebar;
