import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Package,
  Boxes,
  FileText,
  UserCheck,
  Building2,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Customers CRM', path: '/customers', icon: Users },
    { label: 'Products Master', path: '/products', icon: Package },
    { label: 'Stock & Inventory', path: '/inventory', icon: Boxes },
    { label: 'Sales Challans', path: '/challans', icon: FileText },
    { label: 'My Profile', path: '/profile', icon: UserCheck },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo-icon">
          <Building2 size={20} />
        </div>
        <span className="sidebar-title">Mini ERP + CRM</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <IconComponent size={18} />
              <span className="nav-text">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
