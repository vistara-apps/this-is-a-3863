import React from 'react';
import { AlertTriangle, TrendingUp, AlertCircle, Info } from 'lucide-react';

const alertIcons = {
  funding: TrendingUp,
  product: Info,
  regulatory: AlertTriangle,
  controversy: AlertCircle,
  competitor: TrendingUp,
};

const alertColors = {
  funding: 'success',
  product: 'primary',
  regulatory: 'warning',
  controversy: 'error',
  competitor: 'crypto',
};

export default function ImpactAlert({ alert, variant = 'default' }) {
  const Icon = alertIcons[alert.alertType] || AlertCircle;
  const colorClass = alertColors[alert.alertType] || 'primary';
  
  const getImpactText = (score) => {
    if (score >= 90) return 'Critical Impact';
    if (score >= 70) return 'High Impact';
    if (score >= 50) return 'Medium Impact';
    return 'Low Impact';
  };

  if (variant === 'high') {
    return (
      <div className={`card p-4 border-2 border-${colorClass} bg-${colorClass}/5 animate-pulse-slow`}>
        <div className="flex items-start space-x-3">
          <div className={`p-2 bg-${colorClass}/20 rounded-md flex-shrink-0`}>
            <Icon className={`h-5 w-5 text-${colorClass}`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-text">{alert.portfolioCompany}</h4>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-sm text-xs font-medium bg-${colorClass}/20 text-${colorClass}`}>
                  {getImpactText(alert.impactScore)}
                </span>
                <span className="text-xs text-textMuted">
                  {new Date(alert.sentAt).toLocaleTimeString()}
                </span>
              </div>
            </div>
            
            <p className="text-sm text-text mb-2">{alert.summary}</p>
            
            {alert.actionableInsight && (
              <div className="bg-surface p-3 rounded-md">
                <p className="text-sm text-textMuted">
                  <strong>Actionable Insight:</strong> {alert.actionableInsight}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`card p-4 border-l-4 border-${colorClass}`}>
      <div className="flex items-start space-x-3">
        <div className={`p-2 bg-${colorClass}/20 rounded-md flex-shrink-0`}>
          <Icon className={`h-4 w-4 text-${colorClass}`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className="font-medium text-text">{alert.portfolioCompany}</span>
            <span className="text-xs text-textMuted">
              {new Date(alert.sentAt).toLocaleTimeString()}
            </span>
          </div>
          
          <p className="text-sm text-textMuted mb-2">{alert.summary}</p>
          
          <div className="flex items-center justify-between">
            <span className={`px-2 py-0.5 rounded-sm text-xs font-medium bg-${colorClass}/20 text-${colorClass}`}>
              {alert.impactScore}% impact
            </span>
            <button className="text-xs text-primary hover:text-primary/80">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}