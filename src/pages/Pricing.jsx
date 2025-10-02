import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Crown, Users, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started with personalized business intelligence',
    features: [
      '10 articles per month',
      'Basic news feed',
      'Limited case study generation',
      'Email support',
      'Basic portfolio monitoring'
    ],
    limitations: [
      'No unlimited access',
      'No advanced AI features',
      'No team collaboration'
    ],
    cta: 'Current Plan',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: 'per month',
    description: 'For professionals who need unlimited access and advanced insights',
    features: [
      'Unlimited articles',
      'AI-powered case studies',
      'Real-time impact alerts',
      'Advanced portfolio monitoring',
      'Learning modules',
      'Priority support',
      'Export to Notion/PDF',
      'Mobile app access'
    ],
    limitations: [],
    cta: 'Upgrade to Pro',
    popular: true,
  },
  {
    name: 'Teams',
    price: '$29',
    period: 'per month',
    description: 'Built for teams that need collaborative intelligence and shared learning',
    features: [
      'Everything in Pro',
      'Team collaboration tools',
      'Shared reading rooms',
      'Advanced analytics',
      'Custom integrations',
      'Slack/Discord integration',
      'Team management',
      'Bulk export features',
      'Dedicated account manager'
    ],
    limitations: [],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <Link to="/" className="text-xl font-bold text-text">
              FortuneFlow
            </Link>
            <Link to="/app" className="btn-secondary">
              Back to App
            </Link>
          </div>
        </div>
      </header>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-text mb-4">
              Choose Your Intelligence Level
            </h1>
            <p className="text-xl text-textMuted max-w-3xl mx-auto">
              From basic news curation to advanced team collaboration—find the plan that 
              matches your business intelligence needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>

          {/* Alternative Pricing Models */}
          <div className="mt-20 border-t border-border pt-16">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-text mb-4">Alternative Payment Options</h2>
              <p className="text-textMuted">
                Flexible pricing models to suit different usage patterns
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="card p-6">
                <div className="flex items-center mb-4">
                  <Zap className="h-6 w-6 text-accent mr-3" />
                  <h3 className="text-lg font-semibold text-text">Pay-per-Case-Study</h3>
                </div>
                <p className="text-textMuted mb-4">
                  Pay only for the AI-generated case studies you need. Perfect for occasional users.
                </p>
                <div className="text-2xl font-bold text-text mb-4">$0.50 per case study</div>
                <ul className="space-y-2 text-sm text-textMuted">
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    No monthly commitment
                  </li>
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    Access to basic feed
                  </li>
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    Premium case study quality
                  </li>
                </ul>
              </div>

              <div className="card p-6">
                <div className="flex items-center mb-4">
                  <Crown className="h-6 w-6 text-crypto mr-3" />
                  <h3 className="text-lg font-semibold text-text">Tokenized Rewards</h3>
                </div>
                <p className="text-textMuted mb-4">
                  Earn tokens for active reading and engagement. Redeem for premium features.
                </p>
                <div className="text-2xl font-bold text-text mb-4">Coming Soon</div>
                <ul className="space-y-2 text-sm text-textMuted">
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    Earn tokens for reading
                  </li>
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    Redeem for features
                  </li>
                  <li className="flex items-center">
                    <Check className="h-4 w-4 text-success mr-2" />
                    Community governance
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-text text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-text mb-2">
                    Can I change plans anytime?
                  </h3>
                  <p className="text-textMuted text-sm">
                    Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-text mb-2">
                    What happens to my data if I cancel?
                  </h3>
                  <p className="text-textMuted text-sm">
                    Your case studies and saved articles remain accessible for 90 days after cancellation.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-text mb-2">
                    Do you offer refunds?
                  </h3>
                  <p className="text-textMuted text-sm">
                    Yes, we offer a 30-day money-back guarantee for all paid plans.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-text mb-2">
                    Is there a student discount?
                  </h3>
                  <p className="text-textMuted text-sm">
                    Yes, students get 50% off Pro plans with valid student ID verification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PricingCard({ plan }) {
  const getIcon = () => {
    switch (plan.name) {
      case 'Pro':
        return <Crown className="h-6 w-6" />;
      case 'Teams':
        return <Users className="h-6 w-6" />;
      default:
        return <Zap className="h-6 w-6" />;
    }
  };

  return (
    <div className={`card p-8 relative ${plan.popular ? 'border-2 border-primary' : ''}`}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-white text-sm font-medium px-4 py-1 rounded-full">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
          plan.popular ? 'bg-primary/20 text-primary' : 'bg-surface text-textMuted'
        }`}>
          {getIcon()}
        </div>
        <h3 className="text-xl font-bold text-text mb-2">{plan.name}</h3>
        <div className="text-3xl font-bold text-text mb-1">{plan.price}</div>
        <div className="text-textMuted text-sm">{plan.period}</div>
      </div>

      <p className="text-textMuted text-center mb-8">{plan.description}</p>

      <ul className="space-y-3 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start">
            <Check className="h-4 w-4 text-success mr-3 mt-0.5 flex-shrink-0" />
            <span className="text-text text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <button 
        className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
          plan.popular 
            ? 'bg-primary hover:bg-primary/90 text-white' 
            : 'bg-surface hover:bg-surfaceHover text-text border border-border'
        }`}
      >
        {plan.cta}
      </button>

      {plan.limitations.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-textMuted text-xs mb-2">Limitations:</p>
          <ul className="space-y-1">
            {plan.limitations.map((limitation) => (
              <li key={limitation} className="text-textMuted text-xs">
                • {limitation}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}