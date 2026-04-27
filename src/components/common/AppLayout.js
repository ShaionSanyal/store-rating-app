import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const adminNav = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '◈' },
  { to: '/admin/users', label: 'Users', icon: '◉' },
  { to: '/admin/stores', label: 'Stores', icon: '◎' },
];

const userNav = [
  { to: '/stores', label: 'Browse Stores', icon: '◎' },
  { to: '/change-password', label: 'Change Password', icon: '◈' },
];

const storeOwnerNav = [
  { to: '/store-owner/dashboard', label: 'My Store', icon: '◈' },
  { to: '/store-owner/change-password', label: 'Change Password', icon: '◉' },
];

const roleLabel = { admin: 'Administrator', user: 'Member', store_owner: 'Store Owner' };

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems =
    user?.role === 'admin' ? adminNav :
    user?.role === 'store_owner' ? storeOwnerNav :
    userNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">Store<span>Rate</span></div>
          <div className="logo-sub">Platform v1.0</div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Navigation</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">{user?.name?.[0]?.toUpperCase()}</div>
            <div className="user-info">
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{roleLabel[user?.role]}</div>
            </div>
          </div>
          <button className="btn btn-danger btn-sm w-full" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
