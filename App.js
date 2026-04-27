import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider, useAuth } from './context/AuthContext';

// Auth Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminStores from './pages/admin/AdminStores';
import AdminAddUser from './pages/admin/AdminAddUser';
import AdminAddStore from './pages/admin/AdminAddStore';
import AdminUserDetail from './pages/admin/AdminUserDetail';

// User Pages
import UserStores from './pages/user/UserStores';
import UserChangePassword from './pages/user/UserChangePassword';

// Store Owner Pages
import StoreOwnerDashboard from './pages/storeowner/StoreOwnerDashboard';
import StoreOwnerChangePassword from './pages/storeowner/StoreOwnerChangePassword';

// Layout
import AppLayout from './components/common/AppLayout';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-page"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

const RoleRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'store_owner') return <Navigate to="/store-owner/dashboard" replace />;
  return <Navigate to="/stores" replace />;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/" element={<RoleRedirect />} />

    {/* Admin */}
    <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AppLayout /></ProtectedRoute>}>
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="users" element={<AdminUsers />} />
      <Route path="users/:id" element={<AdminUserDetail />} />
      <Route path="users/add" element={<AdminAddUser />} />
      <Route path="stores" element={<AdminStores />} />
      <Route path="stores/add" element={<AdminAddStore />} />
    </Route>

    {/* Normal User */}
    <Route path="/" element={<ProtectedRoute roles={['user']}><AppLayout /></ProtectedRoute>}>
      <Route path="stores" element={<UserStores />} />
      <Route path="change-password" element={<UserChangePassword />} />
    </Route>

    {/* Store Owner */}
    <Route path="/store-owner" element={<ProtectedRoute roles={['store_owner']}><AppLayout /></ProtectedRoute>}>
      <Route path="dashboard" element={<StoreOwnerDashboard />} />
      <Route path="change-password" element={<StoreOwnerChangePassword />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          theme="dark"
          toastStyle={{ background: '#1e1e30', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Sora, sans-serif', fontSize: '14px' }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
