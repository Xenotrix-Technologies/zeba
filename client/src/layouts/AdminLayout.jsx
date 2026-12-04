import React, { useState, Suspense } from 'react';
import { Outlet, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  Megaphone
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function AdminPageLoader() {
  return (
    <div className="min-h-[40vh] flex flex-col items-center justify-center py-16 text-center space-y-3">
      <div className="w-9 h-9 border-3 border-brand-brightPink border-t-transparent rounded-full animate-spin" />
      <span className="text-xs font-semibold text-[#805A82]">Loading panel view...</span>
    </div>
  );
}

export default function AdminLayout() {
  const { admin, isAuthenticated, loading, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDF7F8] text-brand-deepPurple">
        <div className="w-10 h-10 border-4 border-brand-brightPink border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Customers', path: '/admin/customers', icon: Users },
    { label: 'Offer Bar', path: '/admin/offer-bar', icon: Megaphone },
    { label: 'Business Settings', path: '/admin/settings', icon: Sparkles }
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#FDF7F8] text-brand-darkPurple flex flex-col md:flex-row">
      
      {/* Mobile Top Header */}
      <div className="md:hidden sticky top-0 z-30 flex items-center justify-between p-4 bg-[#5F3F68] border-b border-white/10 text-white shadow-md">
        <Link to="/" className="flex items-center space-x-2">
          <img 
            src="/images/zeba-logo.png" 
            alt="ZEBA Admin" 
            className="h-8 w-auto object-contain" 
          />
          <span className="text-xs uppercase tracking-wider font-extrabold text-brand-lightGold ml-1 border-l border-white/20 pl-2">Admin</span>
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-30 backdrop-blur-xs transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sticky Fixed Sidebar (Permanent on Desktop, Never Scrolls away) */}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 left-0 z-40 w-64 md:h-screen bg-[#5F3F68] border-r border-[#4A2F52] text-white flex flex-col justify-between transform transition-transform duration-200 ease-in-out shadow-xl flex-shrink-0 select-none overflow-y-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6">
          
          {/* Brand header */}
          <Link to="/" className="flex flex-col space-y-1 group">
            <img 
              src="/images/zeba-logo.png" 
              alt="ZEBA" 
              className="h-8 w-auto object-contain group-hover:opacity-90 transition-opacity" 
            />
            <span className="text-[10px] text-brand-lightGold font-bold tracking-widest uppercase block text-center pt-1 border-t border-white/10">
              Admin Control Hub
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-brightPink to-brand-deepPink text-white shadow-lg shadow-brand-pink/30'
                      : 'text-burgundy-100/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-white" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Admin user info & Logout */}
        <div className="p-5 border-t border-white/10 space-y-3 bg-[#4D3155]/60">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#38283D] text-brand-gold font-bold flex items-center justify-center text-xs border border-brand-gold/40 flex-shrink-0">
              {admin?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{admin?.username || 'Admin'}</p>
              <p className="text-[10px] text-burgundy-200/70 truncate">{admin?.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-burgundy-900/40 hover:text-burgundy-200 text-burgundy-100 text-xs font-bold flex items-center justify-center space-x-2 transition-colors border border-white/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 bg-[#FDF7F8] p-4 sm:p-8">
        <Suspense fallback={<AdminPageLoader />}>
          <Outlet />
        </Suspense>
      </main>

    </div>
  );
}
