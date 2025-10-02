import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  subscriptionTier: 'free', // free, pro, teams
  articles: [],
  caseStudies: [],
  alerts: [],
  learningModules: [],
  readingHistory: [],
  isLoading: false,
  error: null,
  onboardingComplete: false,
  selectedTopics: [],
  portfolioCompanies: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_SUBSCRIPTION_TIER':
      return { ...state, subscriptionTier: action.payload };
    case 'SET_ARTICLES':
      return { ...state, articles: action.payload };
    case 'ADD_ARTICLE':
      return { ...state, articles: [action.payload, ...state.articles] };
    case 'SET_CASE_STUDIES':
      return { ...state, caseStudies: action.payload };
    case 'ADD_CASE_STUDY':
      return { ...state, caseStudies: [action.payload, ...state.caseStudies] };
    case 'SET_ALERTS':
      return { ...state, alerts: action.payload };
    case 'ADD_ALERT':
      return { ...state, alerts: [action.payload, ...state.alerts] };
    case 'SET_LEARNING_MODULES':
      return { ...state, learningModules: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'COMPLETE_ONBOARDING':
      return { ...state, onboardingComplete: true };
    case 'SET_TOPICS':
      return { ...state, selectedTopics: action.payload };
    case 'SET_PORTFOLIO':
      return { ...state, portfolioCompanies: action.payload };
    case 'ADD_READING_HISTORY':
      return { ...state, readingHistory: [action.payload, ...state.readingHistory] };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Mock data initialization
  useEffect(() => {
    // Initialize with mock data
    const mockArticles = [
      {
        id: 1,
        title: "Bitcoin ETF Approval Drives Institutional Adoption to New Heights",
        summary: "Major financial institutions are rapidly integrating Bitcoin ETFs into their portfolios, marking a watershed moment for cryptocurrency legitimacy in traditional finance.",
        source: "CoinDesk",
        publishedAt: new Date().toISOString(),
        topics: ["crypto", "regulation", "institutional"],
        sentimentScore: 0.8,
        impactScore: 95,
        imageUrl: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&h=200&fit=crop",
        readTime: "4 min read"
      },
      {
        id: 2,
        title: "AI Startup Anthropic Raises $4B Series C Led by Google",
        summary: "Anthropic's latest funding round values the company at $18.4B, positioning it as a major competitor to OpenAI in the enterprise AI market.",
        source: "TechCrunch",
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        topics: ["AI", "funding", "startups"],
        sentimentScore: 0.7,
        impactScore: 88,
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop",
        readTime: "3 min read"
      },
      {
        id: 3,
        title: "Fintech Regulation Framework Proposed by EU Parliament",
        summary: "New regulatory framework aims to balance innovation with consumer protection in the rapidly evolving fintech sector across European markets.",
        source: "Fortune",
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        topics: ["fintech", "regulation", "europe"],
        sentimentScore: 0.2,
        impactScore: 76,
        imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop",
        readTime: "5 min read"
      }
    ];

    const mockLearningModules = [
      {
        id: 1,
        title: "DeFi Yield Farming Economics",
        topic: "DeFi",
        summary: "Understanding the mechanisms behind yield farming, liquidity mining, and token incentives in decentralized finance protocols.",
        estimatedMinutes: 5,
        difficultyLevel: "intermediate",
        completed: false
      },
      {
        id: 2,
        title: "AI Investment Due Diligence Framework",
        topic: "AI",
        summary: "A comprehensive framework for evaluating AI startups, including technical assessment, market analysis, and risk evaluation.",
        estimatedMinutes: 7,
        difficultyLevel: "advanced",
        completed: false
      }
    ];

    const mockAlerts = [
      {
        id: 1,
        portfolioCompany: "Coinbase",
        alertType: "product",
        impactScore: 85,
        sentimentScore: 0.6,
        summary: "Coinbase announces new Layer 2 solution partnership",
        actionableInsight: "Consider monitoring social sentiment and reviewing competitor responses",
        sentAt: new Date().toISOString(),
        isRead: false
      }
    ];

    dispatch({ type: 'SET_ARTICLES', payload: mockArticles });
    dispatch({ type: 'SET_LEARNING_MODULES', payload: mockLearningModules });
    dispatch({ type: 'SET_ALERTS', payload: mockAlerts });
  }, []);

  const value = {
    state,
    dispatch,
    actions: {
      setUser: (user) => dispatch({ type: 'SET_USER', payload: user }),
      setSubscriptionTier: (tier) => dispatch({ type: 'SET_SUBSCRIPTION_TIER', payload: tier }),
      addArticle: (article) => dispatch({ type: 'ADD_ARTICLE', payload: article }),
      addCaseStudy: (caseStudy) => dispatch({ type: 'ADD_CASE_STUDY', payload: caseStudy }),
      addAlert: (alert) => dispatch({ type: 'ADD_ALERT', payload: alert }),
      setLoading: (loading) => dispatch({ type: 'SET_LOADING', payload: loading }),
      setError: (error) => dispatch({ type: 'SET_ERROR', payload: error }),
      completeOnboarding: () => dispatch({ type: 'COMPLETE_ONBOARDING' }),
      setTopics: (topics) => dispatch({ type: 'SET_TOPICS', payload: topics }),
      setPortfolio: (companies) => dispatch({ type: 'SET_PORTFOLIO', payload: companies }),
      addReadingHistory: (history) => dispatch({ type: 'ADD_READING_HISTORY', payload: history }),
    }
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}