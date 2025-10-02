import React, { useState } from 'react';
import { Bell, Filter, CheckCircle, Archive } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ImpactAlert from '../components/ImpactAlert';

const filterOptions = [
  { id: 'all', label: 'All Alerts' },
  { id: 'unread', label: 'Unread' },
  { id: 'high', label: 'High Impact' },
  { id: 'funding', label: 'Funding' },
  { id: 'regulatory', label: 'Regulatory' },
  { id: 'product', label: 'Product' },
];

export default function Alerts() {
  const { state } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredAlerts = state.alerts.filter(alert => {
    switch (selectedFilter) {
      case 'unread':
        return !alert.isRead;
      case 'high':
        return alert.impactScore >= 80;
      case 'funding':
      case 'regulatory':
      case 'product':
        return alert.alertType === selectedFilter;
      default:
        return true;
    }
  });

  const unreadCount = state.alerts.filter(alert => !alert.isRead).length;

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text mb-2">Impact Alerts</h1>
          <p className="text-textMuted">
            Real-time notifications for your portfolio companies
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {unreadCount > 0 && (
            <button className="btn-secondary flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Bell className="h-4 w-4 text-primary" />
            <span className="text-sm text-textMuted">Total Alerts</span>
          </div>
          <div className="text-2xl font-bold text-text">{state.alerts.length}</div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-4 w-4 text-error" />
            <span className="text-sm text-textMuted">Unread</span>
          </div>
          <div className="text-2xl font-bold text-text">{unreadCount}</div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Archive className="h-4 w-4 text-warning" />
            <span className="text-sm text-textMuted">High Impact</span>
          </div>
          <div className="text-2xl font-bold text-text">
            {state.alerts.filter(a => a.impactScore >= 80).length}
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Filter className="h-4 w-4 text-success" />
            <span className="text-sm text-textMuted">Today</span>
          </div>
          <div className="text-2xl font-bold text-text">
            {state.alerts.filter(a => {
              const today = new Date().toDateString();
              return new Date(a.sentAt).toDateString() === today;
            }).length}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelectedFilter(option.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedFilter === option.id
                ? 'bg-primary text-white'
                : 'bg-surface text-textMuted hover:text-text hover:bg-surfaceHover'
            }`}
          >
            {option.label}
            {option.id === 'unread' && unreadCount > 0 && (
              <span className="ml-2 bg-error text-white text-xs rounded-full px-2 py-0.5">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-textMuted mx-auto mb-4" />
            <p className="text-textMuted">No alerts found for the selected filter.</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <ImpactAlert 
              key={alert.id} 
              alert={alert} 
              variant={alert.impactScore >= 90 ? 'high' : 'default'}
            />
          ))
        )}
      </div>

      {/* Setup Portfolio CTA */}
      {state.portfolioCompanies.length === 0 && (
        <div className="card p-6 mt-8 text-center">
          <h3 className="text-lg font-semibold text-text mb-2">Set up Portfolio Monitoring</h3>
          <p className="text-textMuted mb-4">
            Add companies to your portfolio to receive real-time impact alerts.
          </p>
          <button className="btn-primary">
            Add Portfolio Companies
          </button>
        </div>
      )}
    </div>
  );
}