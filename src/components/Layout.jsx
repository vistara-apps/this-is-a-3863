import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  Bell, 
  FileText, 
  TrendingUp, 
  Menu, 
  X,
  User,
  Settings,
  Crown
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const navigation = [
  { name: 'Feed', href: '/app', icon: Home },
  { name: 'Learning', href: '/app/learning', icon: BookOpen },
  { name: 'Alerts', href: '/app/alerts', icon: Bell },
  { name: 'Case Studies', href: '/app/case-studies', icon: FileText },
  { name: 'Crypto', href: '/app/crypto', icon: TrendingUp },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { state } = useApp();
  const location = useLocation();

  const unreadAlerts = state.alerts.filter(alert => !alert.isRead).length;

  return (
    <div className="flex h-screen bg-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-surface border-r border-border">
          <SidebarContent 
            navigation={navigation} 
            unreadAlerts={unreadAlerts}
            subscriptionTier={state.subscriptionTier}
            onClose={() => setSidebarOpen(false)}
          />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:block w-64 bg-surface border-r border-border">
        <SidebarContent 
          navigation={navigation} 
          unreadAlerts={unreadAlerts}
          subscriptionTier={state.subscriptionTier}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navigation */}
        <header className="bg-surface border-b border-border px-lg py-sm">
          <div className="flex items-center justify-between">
            <button
              className="lg:hidden text-textMuted hover:text-text"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="flex-1 lg:flex-none">
              <h1 className="text-xl font-semibold text-text">FortuneFlow</h1>
            </div>

            <div className="flex items-center space-x-sm">
              {state.subscriptionTier === 'free' && (
                <NavLink 
                  to="/pricing" 
                  className="btn-primary flex items-center space-x-1"
                >
                  <Crown className="h-4 w-4" />
                  <span className="hidden sm:inline">Upgrade</span>
                </NavLink>
              )}
              <button className="p-2 text-textMuted hover:text-text rounded-md hover:bg-surfaceHover">
                <Settings className="h-5 w-5" />
              </button>
              <button className="p-2 text-textMuted hover:text-text rounded-md hover:bg-surfaceHover">
                <User className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ navigation, unreadAlerts, subscriptionTier, onClose }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full">
      <div className="p-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text">FortuneFlow</h2>
          {onClose && (
            <button onClick={onClose} className="lg:hidden text-textMuted hover:text-text">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        {subscriptionTier !== 'free' && (
          <div className="mt-sm">
            <span className="inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium bg-primary/20 text-primary">
              {subscriptionTier === 'pro' ? 'Pro' : 'Teams'}
            </span>
          </div>
        )}
      </div>

      <nav className="flex-1 px-lg">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.name}>
                <NavLink
                  to={item.href}
                  onClick={onClose}
                  className={`group flex items-center px-sm py-sm rounded-md text-sm font-medium ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-textMuted hover:text-text hover:bg-surfaceHover'
                  }`}
                >
                  <item.icon className="mr-sm h-5 w-5" />
                  {item.name}
                  {item.name === 'Alerts' && unreadAlerts > 0 && (
                    <span className="ml-auto bg-error text-white text-xs rounded-full px-2 py-0.5">
                      {unreadAlerts}
                    </span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-lg border-t border-border">
        <div className="bg-surface rounded-md p-sm">
          <p className="text-xs text-textMuted">
            {subscriptionTier === 'free' 
              ? 'Free tier - Upgrade for unlimited access'
              : 'Premium features unlocked'
            }
          </p>
        </div>
      </div>
    </div>
  );
}