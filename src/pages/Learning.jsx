import React, { useState } from 'react';
import { Play, Clock, Award, CheckCircle, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';

const difficultyColors = {
  beginner: 'success',
  intermediate: 'warning',
  advanced: 'error',
};

export default function Learning() {
  const { state } = useApp();
  const [selectedTopic, setSelectedTopic] = useState('all');

  const topics = ['all', 'crypto', 'ai', 'fintech', 'defi', 'regulation'];

  const filteredModules = state.learningModules.filter(module => {
    if (selectedTopic === 'all') return true;
    return module.topic.toLowerCase() === selectedTopic;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text mb-2">Learning Modules</h1>
        <p className="text-textMuted">
          Master trending business concepts in 5-minute interactive modules
        </p>
      </div>

      {/* Learning Progress */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text">Your Progress</h2>
          <div className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-accent" />
            <span className="text-sm text-textMuted">3-day streak</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-text">0</div>
            <div className="text-sm text-textMuted">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">45m</div>
            <div className="text-sm text-textMuted">Time Saved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">5</div>
            <div className="text-sm text-textMuted">Badges Earned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">95%</div>
            <div className="text-sm text-textMuted">Retention Rate</div>
          </div>
        </div>
      </div>

      {/* Topic Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedTopic === topic
                ? 'bg-primary text-white'
                : 'bg-surface text-textMuted hover:text-text hover:bg-surfaceHover'
            }`}
          >
            {topic === 'all' ? 'All Topics' : topic.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Learning Modules Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map((module) => (
          <LearningModuleCard key={module.id} module={module} />
        ))}
        
        {/* Locked modules for free tier */}
        {state.subscriptionTier === 'free' && (
          <>
            <LockedModuleCard
              title="Advanced DeFi Strategies"
              topic="DeFi"
              estimatedMinutes={8}
              difficultyLevel="advanced"
            />
            <LockedModuleCard
              title="Crypto Market Psychology"
              topic="Crypto"
              estimatedMinutes={6}
              difficultyLevel="intermediate"
            />
          </>
        )}
      </div>
    </div>
  );
}

function LearningModuleCard({ module }) {
  const { state } = useApp();
  const [isStarting, setIsStarting] = useState(false);

  const handleStart = () => {
    setIsStarting(true);
    // Simulate module start
    setTimeout(() => {
      setIsStarting(false);
    }, 1000);
  };

  return (
    <div className="card p-6 hover:shadow-glow transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`px-2 py-1 rounded-sm text-xs font-medium bg-${difficultyColors[module.difficultyLevel]}/20 text-${difficultyColors[module.difficultyLevel]}`}>
          {module.difficultyLevel}
        </div>
        {module.completed && (
          <CheckCircle className="h-5 w-5 text-success" />
        )}
      </div>

      <h3 className="text-lg font-semibold text-text mb-2">{module.title}</h3>
      <p className="text-textMuted text-sm mb-4 line-clamp-3">{module.summary}</p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-sm text-textMuted">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{module.estimatedMinutes} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="h-4 w-4" />
            <span>{module.topic}</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleStart}
        disabled={isStarting}
        className="btn-primary w-full flex items-center justify-center space-x-2"
      >
        <Play className="h-4 w-4" />
        <span>{isStarting ? 'Starting...' : module.completed ? 'Review' : 'Start Learning'}</span>
      </button>
    </div>
  );
}

function LockedModuleCard({ title, topic, estimatedMinutes, difficultyLevel }) {
  return (
    <div className="card p-6 opacity-60 relative overflow-hidden">
      <div className="absolute inset-0 bg-surface/50 flex items-center justify-center">
        <div className="text-center">
          <Lock className="h-8 w-8 text-textMuted mx-auto mb-2" />
          <p className="text-sm text-textMuted">Upgrade to Pro</p>
        </div>
      </div>

      <div className={`px-2 py-1 rounded-sm text-xs font-medium bg-${difficultyColors[difficultyLevel]}/20 text-${difficultyColors[difficultyLevel]} mb-4 inline-block`}>
        {difficultyLevel}
      </div>

      <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
      <p className="text-textMuted text-sm mb-4">
        Advanced learning module available with Pro subscription.
      </p>

      <div className="flex items-center space-x-4 text-sm text-textMuted mb-4">
        <div className="flex items-center space-x-1">
          <Clock className="h-4 w-4" />
          <span>{estimatedMinutes} min</span>
        </div>
        <div className="flex items-center space-x-1">
          <Award className="h-4 w-4" />
          <span>{topic}</span>
        </div>
      </div>

      <button className="btn-secondary w-full opacity-50 cursor-not-allowed">
        Locked
      </button>
    </div>
  );
}