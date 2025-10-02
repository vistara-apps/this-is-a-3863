import React from 'react';
import { TrendingUp, Clock, BookOpen, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function QuickStats() {
  const { state } = useApp();
  
  const stats = [
    {
      label: 'Articles Today',
      value: state.articles.length,
      icon: BookOpen,
      color: 'primary',
      change: '+12%',
    },
    {
      label: 'Case Studies',
      value: state.caseStudies.length,
      icon: Zap,
      color: 'accent',
      change: '+3 new',
    },
    {
      label: 'Unread Alerts',
      value: state.alerts.filter(a => !a.isRead).length,
      icon: TrendingUp,
      color: 'error',
      change: state.alerts.filter(a => !a.isRead).length > 0 ? 'New' : 'None',
    },
    {
      label: 'Reading Time',
      value: '5m',
      icon: Clock,
      color: 'success',
      change: 'Daily avg',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <div className={`p-2 bg-${stat.color}/20 rounded-md`}>
              <stat.icon className={`h-4 w-4 text-${stat.color}`} />
            </div>
            <span className="text-xs text-textMuted">{stat.change}</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">{stat.value}</div>
          <div className="text-sm text-textMuted">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}