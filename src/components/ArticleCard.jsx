import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  TrendingUp, 
  Bookmark, 
  Share, 
  ExternalLink,
  Zap 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const topicColors = {
  crypto: 'crypto',
  ai: 'accent',
  fintech: 'primary',
  regulation: 'warning',
  funding: 'success',
  product: 'primary',
  startups: 'accent',
  institutional: 'crypto',
  europe: 'warning',
};

export default function ArticleCard({ article, variant = 'default' }) {
  const { state, actions } = useApp();
  
  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const publishedAt = new Date(dateString);
    const diffInHours = Math.floor((now - publishedAt) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const getImpactColor = (score) => {
    if (score >= 90) return 'error';
    if (score >= 70) return 'warning';
    return 'success';
  };

  const canGenerateCaseStudy = state.subscriptionTier !== 'free' || 
    state.caseStudies.filter(cs => cs.articleId === article.id).length === 0;

  const handleGenerateCaseStudy = async () => {
    if (!canGenerateCaseStudy) return;
    
    actions.setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const caseStudy = {
        id: Date.now(),
        articleId: article.id,
        problemStatement: "Traditional financial institutions struggled to integrate cryptocurrency services due to regulatory uncertainty and technical complexity.",
        strategyUsed: "Incremental adoption approach with regulatory-first compliance framework and strategic partnerships with crypto-native companies.",
        resultsAchieved: "300% increase in crypto-related revenue streams, 85% reduction in compliance overhead, market leadership position established.",
        keyTakeaways: [
          "Regulatory clarity enables institutional adoption",
          "Strategic partnerships accelerate market entry",
          "Incremental approach reduces implementation risk"
        ],
        implementationFramework: {
          phase1: "Regulatory compliance assessment",
          phase2: "Strategic partnership identification", 
          phase3: "Pilot program implementation",
          phase4: "Full-scale rollout"
        },
        tags: article.topics,
        generatedAt: new Date().toISOString()
      };
      
      actions.addCaseStudy(caseStudy);
      actions.setLoading(false);
    }, 2000);
  };

  if (variant === 'compact') {
    return (
      <div className="card p-4 hover:shadow-glow transition-shadow">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm text-textMuted">{article.source}</span>
              <span className="text-textMuted">•</span>
              <span className="text-sm text-textMuted">{formatTimeAgo(article.publishedAt)}</span>
              <div className={`px-2 py-0.5 rounded-sm text-xs font-medium bg-${getImpactColor(article.impactScore)}/20 text-${getImpactColor(article.impactScore)}`}>
                {article.impactScore}% impact
              </div>
            </div>
            <Link to={`/app/article/${article.id}`}>
              <h3 className="font-semibold text-text hover:text-primary transition-colors mb-2">
                {article.title}
              </h3>
            </Link>
            <div className="flex items-center space-x-2">
              {article.topics.slice(0, 3).map((topic) => (
                <span
                  key={topic}
                  className={`px-2 py-0.5 rounded-sm text-xs font-medium bg-${topicColors[topic] || 'primary'}/20 text-${topicColors[topic] || 'primary'}`}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <button 
              onClick={handleGenerateCaseStudy}
              disabled={!canGenerateCaseStudy || state.isLoading}
              className="p-2 text-textMuted hover:text-primary transition-colors disabled:opacity-50"
              title="Generate Case Study"
            >
              <Zap className="h-4 w-4" />
            </button>
            <button className="p-2 text-textMuted hover:text-primary transition-colors">
              <Bookmark className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="card p-6 hover:shadow-glow transition-shadow">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Image */}
        {article.imageUrl && (
          <div className="lg:w-64 flex-shrink-0">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-48 lg:h-32 object-cover rounded-md"
            />
          </div>
        )}
        
        {/* Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2 text-sm text-textMuted">
              <span>{article.source}</span>
              <span>•</span>
              <span>{formatTimeAgo(article.publishedAt)}</span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>
            
            <div className={`px-2 py-1 rounded-sm text-xs font-medium bg-${getImpactColor(article.impactScore)}/20 text-${getImpactColor(article.impactScore)}`}>
              {article.impactScore}% impact
            </div>
          </div>

          {/* Title */}
          <Link to={`/app/article/${article.id}`}>
            <h2 className="text-xl font-semibold text-text hover:text-primary transition-colors mb-3 line-clamp-2">
              {article.title}
            </h2>
          </Link>

          {/* Summary */}
          <p className="text-textMuted mb-4 line-clamp-3">
            {article.summary}
          </p>

          {/* Topics */}
          <div className="flex flex-wrap gap-2 mb-4">
            {article.topics.map((topic) => (
              <span
                key={topic}
                className={`px-2 py-1 rounded-sm text-xs font-medium bg-${topicColors[topic] || 'primary'}/20 text-${topicColors[topic] || 'primary'}`}
              >
                {topic}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link to={`/app/article/${article.id}`} className="btn-primary text-sm">
                Read Article
              </Link>
              <button 
                onClick={handleGenerateCaseStudy}
                disabled={!canGenerateCaseStudy || state.isLoading}
                className="btn-secondary text-sm flex items-center space-x-1 disabled:opacity-50"
              >
                <Zap className="h-3 w-3" />
                <span>
                  {state.isLoading ? 'Generating...' : 'Case Study'}
                </span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button className="p-2 text-textMuted hover:text-primary transition-colors">
                <Bookmark className="h-4 w-4" />
              </button>
              <button className="p-2 text-textMuted hover:text-primary transition-colors">
                <Share className="h-4 w-4" />
              </button>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-textMuted hover:text-primary transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}