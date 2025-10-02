import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bookmark, 
  Share, 
  ExternalLink, 
  Clock,
  Zap,
  CheckCircle,
  Download 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ArticleReader() {
  const { id } = useParams();
  const { state, actions } = useApp();
  const [readingProgress, setReadingProgress] = useState(0);
  const [showCaseStudy, setShowCaseStudy] = useState(false);
  const [generatingCaseStudy, setGeneratingCaseStudy] = useState(false);

  const article = state.articles.find(a => a.id === parseInt(id));
  const caseStudy = state.caseStudies.find(cs => cs.articleId === parseInt(id));

  useEffect(() => {
    if (!article) return;

    // Simulate reading progress
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrollTop = window.pageYOffset;
      const progress = (scrollTop / documentHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article]);

  useEffect(() => {
    if (article) {
      // Track reading history
      actions.addReadingHistory({
        userId: 1,
        articleId: article.id,
        readAt: new Date().toISOString(),
        timeSpent: 0,
        completionPercent: 0,
      });
    }
  }, [article, actions]);

  const handleGenerateCaseStudy = async () => {
    if (caseStudy || generatingCaseStudy) return;

    setGeneratingCaseStudy(true);
    
    // Simulate API call to generate case study
    setTimeout(() => {
      const newCaseStudy = {
        id: Date.now(),
        articleId: article.id,
        problemStatement: "Traditional financial institutions struggled to integrate cryptocurrency services due to regulatory uncertainty and technical complexity, limiting their ability to serve crypto-native customers.",
        strategyUsed: "Incremental adoption approach with regulatory-first compliance framework and strategic partnerships with established crypto companies to reduce technical and regulatory risks.",
        resultsAchieved: "300% increase in crypto-related revenue streams, 85% reduction in compliance overhead through automated reporting, and market leadership position in institutional crypto services.",
        keyTakeaways: [
          "Regulatory clarity enables institutional adoption at scale",
          "Strategic partnerships accelerate market entry while reducing risk",
          "Incremental approach allows for learning and iteration",
          "Compliance automation reduces operational overhead significantly"
        ],
        implementationFramework: {
          phase1: "Regulatory compliance assessment and framework development",
          phase2: "Strategic partnership identification and due diligence", 
          phase3: "Pilot program implementation with select customers",
          phase4: "Full-scale rollout with monitoring and optimization"
        },
        tags: article.topics,
        generatedAt: new Date().toISOString()
      };
      
      actions.addCaseStudy(newCaseStudy);
      setGeneratingCaseStudy(false);
      setShowCaseStudy(true);
    }, 3000);
  };

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Article Not Found</h1>
          <Link to="/app" className="btn-primary">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-border z-50">
        <div 
          className="h-full bg-primary transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Link to="/app" className="btn-secondary flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Feed</span>
        </Link>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-textMuted hover:text-primary transition-colors">
            <Bookmark className="h-5 w-5" />
          </button>
          <button className="p-2 text-textMuted hover:text-primary transition-colors">
            <Share className="h-5 w-5" />
          </button>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-textMuted hover:text-primary transition-colors"
          >
            <ExternalLink className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* Article Content */}
      <article className="space-y-8">
        {/* Article Header */}
        <header>
          <div className="flex items-center space-x-4 text-sm text-textMuted mb-4">
            <span>{article.source}</span>
            <span>•</span>
            <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{article.readTime}</span>
            </span>
          </div>
          
          <h1 className="text-3xl font-bold text-text mb-4">{article.title}</h1>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {article.topics.map((topic) => (
              <span
                key={topic}
                className="px-3 py-1 rounded-md text-sm font-medium bg-primary/20 text-primary"
              >
                {topic}
              </span>
            ))}
          </div>
        </header>

        {/* Article Image */}
        {article.imageUrl && (
          <div className="rounded-lg overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-64 object-cover"
            />
          </div>
        )}

        {/* Article Body */}
        <div className="prose prose-invert max-w-none">
          <p className="text-xl text-textMuted leading-8 mb-8">{article.summary}</p>
          
          {/* Mock article content */}
          <div className="space-y-6 text-text leading-7">
            <p>
              The landscape of institutional cryptocurrency adoption has undergone a dramatic transformation 
              in recent months, with traditional financial institutions rapidly integrating digital asset 
              services into their core offerings. This shift represents more than just a trend—it signals 
              a fundamental change in how established financial players view the role of cryptocurrencies 
              in modern portfolio management.
            </p>
            
            <p>
              Major banks and investment firms that once dismissed Bitcoin and other digital assets as 
              speculative instruments are now actively building infrastructure to serve crypto-native 
              clients. The approval of Bitcoin ETFs has acted as a catalyst, providing institutional 
              investors with a regulated pathway to gain exposure to cryptocurrency markets.
            </p>
            
            <h3 className="text-xl font-semibold text-text mt-8 mb-4">
              Regulatory Clarity Drives Adoption
            </h3>
            
            <p>
              The key driver behind this institutional embrace has been increasing regulatory clarity. 
              Financial institutions have long cited regulatory uncertainty as a primary barrier to 
              cryptocurrency adoption. However, recent guidance from regulatory bodies and the approval 
              of crypto-related financial products have provided the certainty that institutional 
              players require.
            </p>
            
            <p>
              This regulatory progress has enabled institutions to develop comprehensive compliance 
              frameworks that address anti-money laundering (AML) requirements, know-your-customer 
              (KYC) protocols, and custody standards specific to digital assets.
            </p>
            
            <h3 className="text-xl font-semibold text-text mt-8 mb-4">
              Strategic Partnerships Accelerate Implementation
            </h3>
            
            <p>
              Rather than building cryptocurrency capabilities from scratch, many traditional institutions 
              have pursued strategic partnerships with established crypto companies. This approach allows 
              them to leverage existing expertise while maintaining compliance with their regulatory 
              obligations.
            </p>
            
            <p>
              These partnerships typically involve crypto exchanges providing technical infrastructure 
              and custody services, while traditional institutions contribute their client relationships 
              and regulatory expertise. The result is a hybrid model that combines the innovation of 
              crypto-native companies with the stability and trust of established financial institutions.
            </p>
          </div>
        </div>
      </article>

      {/* Case Study Generation */}
      <div className="mt-12 border-t border-border pt-8">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text">AI-Generated Case Study</h3>
            {caseStudy && (
              <span className="flex items-center space-x-1 text-success text-sm">
                <CheckCircle className="h-4 w-4" />
                <span>Generated</span>
              </span>
            )}
          </div>
          
          <p className="text-textMuted mb-4">
            Transform this article into a structured business framework with problem statement, 
            strategy analysis, and implementation guide.
          </p>
          
          {!caseStudy && !generatingCaseStudy && (
            <button
              onClick={handleGenerateCaseStudy}
              className="btn-primary flex items-center space-x-2"
            >
              <Zap className="h-4 w-4" />
              <span>Generate Case Study</span>
            </button>
          )}
          
          {generatingCaseStudy && (
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
              <span className="text-textMuted">Analyzing article and generating insights...</span>
            </div>
          )}
          
          {caseStudy && (
            <div className="space-y-4">
              <button
                onClick={() => setShowCaseStudy(!showCaseStudy)}
                className="btn-secondary flex items-center space-x-2"
              >
                <CheckCircle className="h-4 w-4" />
                <span>{showCaseStudy ? 'Hide' : 'View'} Case Study</span>
              </button>
              
              {showCaseStudy && (
                <div className="animate-fade-in space-y-6 bg-surface p-6 rounded-lg border border-border">
                  <div>
                    <h4 className="font-semibold text-text mb-2">Problem Statement</h4>
                    <p className="text-textMuted">{caseStudy.problemStatement}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text mb-2">Strategy Used</h4>
                    <p className="text-textMuted">{caseStudy.strategyUsed}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text mb-2">Results Achieved</h4>
                    <p className="text-textMuted">{caseStudy.resultsAchieved}</p>
                  </div>
                  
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
                  
                  <div className="flex items-center space-x-4">
                    <Link to="/app/case-studies" className="btn-secondary flex items-center space-x-2">
                      <ExternalLink className="h-4 w-4" />
                      <span>View in Library</span>
                    </Link>
                    <button className="btn-secondary flex items-center space-x-2">
                      <Download className="h-4 w-4" />
                      <span>Export PDF</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}