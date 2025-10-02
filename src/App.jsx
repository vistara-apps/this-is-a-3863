import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useApp } from './context/AppContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Onboarding from './pages/Onboarding';
import ArticleReader from './pages/ArticleReader';
import Learning from './pages/Learning';
import Alerts from './pages/Alerts';
import CaseStudies from './pages/CaseStudies';
import Pricing from './pages/Pricing';

function App() {
  const { state } = useApp();

  return (
    <div className="min-h-screen bg-bg">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="article/:id" element={<ArticleReader />} />
          <Route path="learning" element={<Learning />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="case-studies" element={<CaseStudies />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;