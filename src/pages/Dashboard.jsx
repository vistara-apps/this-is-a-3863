import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Filter, 
  Clock, 
  TrendingUp, 
  BookOpen, 
  ExternalLink,
  Bookmark,
  Share,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ArticleCard from '../components/ArticleCard';
import ImpactAlert from '../components/ImpactAlert';
import QuickStats from '../components/QuickStats';

const filterOptions = [
  { id: 'all', label: 'All Topics' },
  { id: 'crypto', label: 'Crypto & Web3' },
  { id: 'ai', label: 'AI & Tech' },
  { id: 'fintech', label: 'Fintech' },
  { id: 'regulation', label: 'Regulation' },
];

const sortOptions = [
  { id: 'relevance', label: 'Most Relevant' },
  { id: 'recent', label: 'Most Recent' },
  { id: 'impact', label: 'Highest Impact' },
];

export default function Dashboard() {
  const { state } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedSort, setSelectedSort] = useState('relevance');
  const [viewMode, setViewMode] = useState('cards'); // cards, compact

  const filteredArticles = state.articles.filter(article => {
    if (selectedFilter === 'all') return true;
    return article.topics.includes(selectedFilter);
  });

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    switch (selectedSort) {
      case 'recent':
        return new Date(b.publishedAt) - new Date(a.publishedAt);
      case 'impact':
        return b.impactScore - a.impactScore;
      default:
        return b.impactScore - a.impactScore; // Default to relevance (impact score)
    }
  });

  const recentAlerts = state.alerts.filter(alert => !alert.isRead).slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text mb-2">
          Good morning! Here's your intelligence briefing
        </h1>
        <p className="text-textMuted">
          {filteredArticles.length} articles curated for your interests
        </p>
      </div>

      {/* Quick Stats */}
      <QuickStats />

      {/* Recent Alerts */}
      {recentAlerts.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-text">Impact Alerts</h2>
            <Link to="/app/alerts" className="text-primary hover:text-primary/80 text-sm">
              View all alerts
            </Link>
          </div>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <ImpactAlert key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      )}

      {/* Feed Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-textMuted" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="input text-sm min-w-0"
            >
              {filterOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-textMuted" />
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="input text-sm min-w-0"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-auto">
          <button
            onClick={() => setViewMode('cards')}
            className={`p-2 rounded-md ${viewMode === 'cards' ? 'bg-primary text-white' : 'text-textMuted hover:text-text'}`}
          >
            <BookOpen className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('compact')}
            className={`p-2 rounded-md ${viewMode === 'compact' ? 'bg-primary text-white' : 'text-textMuted hover:text-text'}`}
          >
            <TrendingUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Articles Feed */}
      <div className="space-y-6">
        {sortedArticles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-textMuted">No articles found for the selected filters.</p>
          </div>
        ) : (
          sortedArticles.map((article) => (
            <ArticleCard 
              key={article.id} 
              article={article} 
              variant={viewMode === 'compact' ? 'compact' : 'default'}
            />
          ))
        )}
      </div>

      {/* Load More */}
      {sortedArticles.length > 0 && (
        <div className="text-center mt-8">
          <button className="btn-secondary">
            Load More Articles
          </button>
        </div>
      )}
    </div>
  );
}