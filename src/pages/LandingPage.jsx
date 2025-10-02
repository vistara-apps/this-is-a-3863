import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Zap, 
  Brain, 
  Shield, 
  TrendingUp,
  Users,
  Clock,
  Star
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-text">FortuneFlow</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/pricing" className="text-textMuted hover:text-text">
                Pricing
              </Link>
              <Link to="/onboarding" className="btn-primary">
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-5xl font-bold tracking-tight text-text mb-6">
                Financial AI and tech news 
                <span className="text-primary"> for smartest pros</span>
              </h1>
              <p className="text-xl text-textMuted mb-8 leading-8">
                Your personalized business intelligence stream—crypto-first, impact-focused. 
                Get actionable insights in 5 minutes or less.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/onboarding" className="btn-primary flex items-center justify-center">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <button className="btn-secondary">
                  Watch Demo
                </button>
              </div>
              <div className="mt-8 flex items-center space-x-6 text-sm text-textMuted">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  5-min daily briefings
                </div>
                <div className="flex items-center">
                  <Zap className="h-4 w-4 mr-1" />
                  AI-powered insights
                </div>
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Crypto-first
                </div>
              </div>
            </div>
            
            <div className="animate-slide-up">
              <div className="card p-8 bg-gradient-to-br from-surface to-surfaceHover">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-text">Today's Intelligence</h3>
                  <span className="text-xs text-textMuted">Updated 2 min ago</span>
                </div>
                
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-medium text-text mb-1">Bitcoin ETF Approval Impact</h4>
                    <p className="text-sm text-textMuted">95% impact score • Institutional adoption surge</p>
                  </div>
                  <div className="border-l-4 border-crypto pl-4">
                    <h4 className="font-medium text-text mb-1">Anthropic $4B Series C</h4>
                    <p className="text-sm text-textMuted">88% impact score • AI market consolidation</p>
                  </div>
                  <div className="border-l-4 border-warning pl-4">
                    <h4 className="font-medium text-text mb-1">EU Fintech Regulation</h4>
                    <p className="text-sm text-textMuted">76% impact score • Compliance requirements</p>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-textMuted">Your daily briefing ready</span>
                    <span className="text-primary">5 min read</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">
              Claims from community
            </h2>
            <p className="text-xl text-textMuted max-w-3xl mx-auto">
              Courses of prof-level your financial and risk workflows
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Brain}
              title="AI-Powered Curation"
              description="Intelligent news feed that learns from your role and industry focus. Get 95% noise reduction."
              highlight="5 minutes daily"
            />
            <FeatureCard
              icon={Shield}
              title="Impact Alerts"
              description="Real-time monitoring of your portfolio companies with sentiment analysis and predicted impact scores."
              highlight="15-min alerts"
            />
            <FeatureCard
              icon={Zap}
              title="Case Study Engine"
              description="Automatically converts articles into structured frameworks with implementation guides."
              highlight="30-sec extraction"
            />
            <FeatureCard
              icon={TrendingUp}
              title="Crypto Intelligence"
              description="Market narratives, on-chain data, and regulatory radar in one crypto-focused dashboard."
              highlight="Real-time data"
            />
            <FeatureCard
              icon={Users}
              title="Team Collaboration"
              description="Shared annotation spaces and collaborative learning modules for institutional knowledge."
              highlight="Team learning"
            />
            <FeatureCard
              icon={Star}
              title="Micro-Learning"
              description="Complex topics broken into 5-minute interactive modules with proven retention methodology."
              highlight="3x retention"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border">
        <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-text mb-4">
            Ready to transform your business intelligence?
          </h2>
          <p className="text-xl text-textMuted mb-8">
            Join thousands of professionals who get actionable insights in 5 minutes daily.
          </p>
          <Link to="/onboarding" className="btn-primary text-lg px-8 py-3">
            Start Your Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center text-textMuted">
            <p>&copy; 2024 FortuneFlow. Built for the smartest business professionals.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, highlight }) {
  return (
    <div className="card p-6 hover:shadow-glow transition-shadow">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-primary/20 rounded-md mr-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <span className="text-xs font-medium text-accent bg-accent/20 px-2 py-1 rounded-sm">
          {highlight}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
      <p className="text-textMuted">{description}</p>
    </div>
  );
}