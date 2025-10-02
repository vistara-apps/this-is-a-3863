import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

const roles = [
  { id: 'founder', label: 'Founder', description: 'Building and scaling companies' },
  { id: 'investor', label: 'Investor', description: 'Evaluating investment opportunities' },
  { id: 'analyst', label: 'Analyst', description: 'Research and market analysis' },
  { id: 'student', label: 'Student', description: 'Learning business and finance' },
];

const industries = [
  { id: 'crypto', label: 'Crypto & Web3', color: 'crypto' },
  { id: 'fintech', label: 'Fintech', color: 'primary' },
  { id: 'ai', label: 'AI & Machine Learning', color: 'accent' },
  { id: 'healthcare', label: 'Healthcare', color: 'success' },
  { id: 'enterprise', label: 'Enterprise Software', color: 'warning' },
  { id: 'ecommerce', label: 'E-commerce', color: 'error' },
];

const steps = [
  { id: 1, title: 'Choose Your Role', description: 'Help us personalize your experience' },
  { id: 2, title: 'Select Industries', description: 'Pick your areas of interest (1-5)' },
  { id: 3, title: 'Portfolio Setup', description: 'Add companies to monitor (optional)' },
  { id: 4, title: 'Complete Setup', description: 'Your personalized feed awaits' },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [portfolioCompanies, setPortfolioCompanies] = useState('');
  const navigate = useNavigate();
  const { actions } = useApp();

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      actions.setUser({
        role: selectedRole,
        industries: selectedIndustries,
        portfolioCompanies: portfolioCompanies.split(',').map(c => c.trim()).filter(Boolean),
      });
      actions.setTopics(selectedIndustries);
      actions.setPortfolio(portfolioCompanies.split(',').map(c => c.trim()).filter(Boolean));
      actions.completeOnboarding();
      navigate('/app');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedRole !== '';
      case 2:
        return selectedIndustries.length >= 1;
      case 3:
        return true; // Portfolio is optional
      case 4:
        return true;
      default:
        return false;
    }
  };

  const toggleIndustry = (industryId) => {
    setSelectedIndustries(prev => {
      if (prev.includes(industryId)) {
        return prev.filter(id => id !== industryId);
      } else if (prev.length < 5) {
        return [...prev, industryId];
      }
      return prev;
    });
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-6">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep >= step.id 
                    ? 'bg-primary text-white' 
                    : 'bg-surface border border-border text-textMuted'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="text-sm">{step.id}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 w-16 mx-4 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="card p-8 animate-fade-in">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-text mb-2">
              {steps[currentStep - 1].title}
            </h1>
            <p className="text-textMuted">
              {steps[currentStep - 1].description}
            </p>
          </div>

          {/* Step 1: Role Selection */}
          {currentStep === 1 && (
            <div className="space-y-3">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full p-4 rounded-md border-2 text-left transition-colors ${
                    selectedRole === role.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-surface hover:bg-surfaceHover'
                  }`}
                >
                  <div className="font-medium text-text">{role.label}</div>
                  <div className="text-sm text-textMuted">{role.description}</div>
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Industry Selection */}
          {currentStep === 2 && (
            <div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {industries.map((industry) => (
                  <button
                    key={industry.id}
                    onClick={() => toggleIndustry(industry.id)}
                    disabled={!selectedIndustries.includes(industry.id) && selectedIndustries.length >= 5}
                    className={`p-4 rounded-md border-2 text-left transition-colors ${
                      selectedIndustries.includes(industry.id)
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-surface hover:bg-surfaceHover disabled:opacity-50'
                    }`}
                  >
                    <div className="font-medium text-text">{industry.label}</div>
                  </button>
                ))}
              </div>
              <p className="text-sm text-textMuted text-center">
                Selected {selectedIndustries.length}/5 industries
              </p>
            </div>
          )}

          {/* Step 3: Portfolio Setup */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Portfolio Companies (Optional)
                </label>
                <textarea
                  value={portfolioCompanies}
                  onChange={(e) => setPortfolioCompanies(e.target.value)}
                  placeholder="Enter company names separated by commas (e.g., Coinbase, OpenAI, Stripe)"
                  className="input w-full h-24 resize-none"
                />
              </div>
              <p className="text-sm text-textMuted">
                We'll monitor these companies for important news and send you impact alerts.
              </p>
            </div>
          )}

          {/* Step 4: Complete */}
          {currentStep === 4 && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Check className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text mb-2">You're all set!</h3>
                <p className="text-textMuted">
                  Your personalized news feed is ready with {selectedIndustries.length} industries
                  {portfolioCompanies && ` and ${portfolioCompanies.split(',').length} portfolio companies`}.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === 4 ? 'Complete Setup' : 'Next'}
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}