import React, { useState } from 'react';
import { FileText, Filter, Download, Share, BookOpen, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';

const tagColors = {
  crypto: 'crypto',
  ai: 'accent', 
  fintech: 'primary',
  regulation: 'warning',
  funding: 'success',
  strategy: 'primary',
  marketing: 'accent',
  product: 'crypto',
};

export default function CaseStudies() {
  const { state } = useApp();
  const [selectedTag, setSelectedTag] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allTags = ['all', ...new Set(state.caseStudies.flatMap(cs => cs.tags))];

  const filteredCaseStudies = state.caseStudies.filter(caseStudy => {
    const matchesTag = selectedTag === 'all' || caseStudy.tags.includes(selectedTag);
    const matchesSearch = searchQuery === '' || 
      caseStudy.problemStatement.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseStudy.strategyUsed.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesTag && matchesSearch;
  });

  const canAccessAllCaseStudies = state.subscriptionTier !== 'free';

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text mb-2">Case Study Library</h1>
        <p className="text-textMuted">
          Your collection of actionable business frameworks extracted from articles
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <FileText className="h-4 w-4 text-primary" />
            <span className="text-sm text-textMuted">Total Cases</span>
          </div>
          <div className="text-2xl font-bold text-text">{state.caseStudies.length}</div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <BookOpen className="h-4 w-4 text-success" />
            <span className="text-sm text-textMuted">This Week</span>
          </div>
          <div className="text-2xl font-bold text-text">0</div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Download className="h-4 w-4 text-accent" />
            <span className="text-sm text-textMuted">Downloaded</span>
          </div>
          <div className="text-2xl font-bold text-text">0</div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Share className="h-4 w-4 text-crypto" />
            <span className="text-sm text-textMuted">Shared</span>
          </div>
          <div className="text-2xl font-bold text-text">0</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search case studies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input flex-1"
        />
        
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedTag === tag
                  ? 'bg-primary text-white'
                  : 'bg-surface text-textMuted hover:text-text hover:bg-surfaceHover'
              }`}
            >
              {tag === 'all' ? 'All Tags' : tag}
            </button>
          ))}
        </div>
      </div>

      {/* Case Studies Grid */}
      <div className="space-y-6">
        {filteredCaseStudies.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-textMuted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text mb-2">No Case Studies Found</h3>
            <p className="text-textMuted mb-4">
              {state.caseStudies.length === 0 
                ? "Start generating case studies from articles to build your library."
                : "Try adjusting your search or filter criteria."
              }
            </p>
            {state.caseStudies.length === 0 && (
              <button 
                onClick={() => window.history.back()}
                className="btn-primary"
              >
                Browse Articles
              </button>
            )}
          </div>
        ) : (
          filteredCaseStudies.map((caseStudy, index) => (
            <CaseStudyCard 
              key={caseStudy.id} 
              caseStudy={caseStudy} 
              isLocked={!canAccessAllCaseStudies && index >= 1}
            />
          ))
        )}
        
        {/* Locked case studies for free tier */}
        {!canAccessAllCaseStudies && state.caseStudies.length > 0 && (
          <div className="card p-6 border-2 border-dashed border-border opacity-60">
            <div className="text-center">
              <Lock className="h-8 w-8 text-textMuted mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text mb-2">More Case Studies Available</h3>
              <p className="text-textMuted mb-4">
                Upgrade to Pro to access unlimited case study generation and your complete library.
              </p>
              <button className="btn-primary">
                Upgrade to Pro
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CaseStudyCard({ caseStudy, isLocked = false }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (isLocked) {
    return (
      <div className="card p-6 opacity-60 relative">
        <div className="absolute top-4 right-4">
          <Lock className="h-5 w-5 text-textMuted" />
        </div>
        
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-text mb-2">
            Advanced Marketing Strategy Case Study
          </h3>
          <p className="text-textMuted">
            This case study is available with Pro subscription...
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 rounded-sm text-xs font-medium bg-primary/20 text-primary">
              marketing
            </span>
            <span className="px-2 py-1 rounded-sm text-xs font-medium bg-success/20 text-success">
              strategy
            </span>
          </div>
          <button className="btn-secondary opacity-50 cursor-not-allowed">
            Locked
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text mb-2">
            Case Study #{caseStudy.id}
          </h3>
          <p className="text-sm text-textMuted">
            Generated {new Date(caseStudy.generatedAt).toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-textMuted hover:text-primary transition-colors">
            <Download className="h-4 w-4" />
          </button>
          <button className="p-2 text-textMuted hover:text-primary transition-colors">
            <Share className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="mb-4">
        <h4 className="font-semibold text-text mb-2">Problem Statement</h4>
        <p className="text-textMuted">{caseStudy.problemStatement}</p>
      </div>

      {/* Strategy Used */}
      <div className="mb-4">
        <h4 className="font-semibold text-text mb-2">Strategy Used</h4>
        <p className="text-textMuted">{caseStudy.strategyUsed}</p>
      </div>

      {/* Results */}
      <div className="mb-4">
        <h4 className="font-semibold text-text mb-2">Results Achieved</h4>
        <p className="text-textMuted">{caseStudy.resultsAchieved}</p>
      </div>

      {/* Expandable Sections */}
      {isExpanded && (
        <div className="space-y-4 animate-fade-in">
          {/* Key Takeaways */}
          <div>
            <h4 className="font-semibold text-text mb-2">Key Takeaways</h4>
            <ul className="space-y-2">
              {caseStudy.keyTakeaways.map((takeaway, index) => (
                <li key={index} className="flex items-start space-x-2 text-textMuted">
                  <span className="text-primary">•</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Implementation Framework */}
          <div>
            <h4 className="font-semibold text-text mb-2">Implementation Framework</h4>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(caseStudy.implementationFramework).map(([phase, description]) => (
                <div key={phase} className="bg-surface p-3 rounded-md">
                  <div className="font-medium text-text capitalize mb-1">
                    {phase.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </div>
                  <div className="text-sm text-textMuted">{description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-2">
          {caseStudy.tags.map((tag) => (
            <span
              key={tag}
              className={`px-2 py-1 rounded-sm text-xs font-medium bg-${tagColors[tag] || 'primary'}/20 text-${tagColors[tag] || 'primary'}`}
            >
              {tag}
            </span>
          ))}
        </div>
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn-secondary text-sm"
        >
          {isExpanded ? 'Show Less' : 'Show More'}
        </button>
      </div>
    </div>
  );
}