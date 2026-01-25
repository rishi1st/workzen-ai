import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Sparkles, Brain, Zap, Users, Target, TrendingUp, Clock, Bell, GitBranch, Shield, CheckCircle, Mail, ArrowRight } from 'lucide-react';

export default function WorkZenAiLanding() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [progress, setProgress] = useState(0);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const intervalRef = useRef(null);
  const featureIntervalRef = useRef(null);

  // Optimized intervals with cleanup
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 0.5)); // Slower, smoother animation
    }, 50);
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    featureIntervalRef.current = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 6);
    }, 4000); // Slightly slower for better UX
    
    return () => {
      if (featureIntervalRef.current) clearInterval(featureIntervalRef.current);
    };
  }, []);

  // Memoize static data
  const features = useMemo(() => [
    {
      icon: <Brain className="w-6 h-6" aria-hidden="true" />,
      title: "AI-Powered Intent Detection",
      desc: "Automatically understands tasks, deadlines, and priorities from your messages",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Zap className="w-6 h-6" aria-hidden="true" />,
      title: "Smart Workflow Learning",
      desc: "Learns your team's patterns and automates repetitive workflows",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Target className="w-6 h-6" aria-hidden="true" />,
      title: "Auto Task Creation",
      desc: "Creates tasks from Slack, Gmail, and GitHub automatically",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Clock className="w-6 h-6" aria-hidden="true" />,
      title: "Intelligent Reminders",
      desc: "Proactive deadline detection with smart escalation",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <TrendingUp className="w-6 h-6" aria-hidden="true" />,
      title: "Productivity Analytics",
      desc: "Real-time insights into team performance and bottlenecks",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Users className="w-6 h-6" aria-hidden="true" />,
      title: "Team Intelligence",
      desc: "Understands who does what and suggests optimal assignments",
      color: "from-pink-500 to-rose-500"
    }
  ], []);

  const buildStatus = useMemo(() => [
    { label: "Authentication System", status: "complete" },
    { label: "Event Ingestion Engine", status: "building" },
    { label: "AI Intent Processing", status: "building" },
    { label: "Workflow Learning", status: "pending" },
    { label: "Automation Engine", status: "pending" },
    { label: "Analytics Dashboard", status: "pending" }
  ], []);

  const howItWorks = useMemo(() => [
    { num: "01", title: "Connect Tools", desc: "Link Slack, Gmail, GitHub" },
    { num: "02", title: "AI Listens", desc: "Understands your conversations" },
    { num: "03", title: "Auto Creates", desc: "Tasks, reminders, workflows" },
    { num: "04", title: "Learns & Improves", desc: "Gets smarter over time" }
  ], []);

  // Event handlers
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // In production, add API call here
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail('');
    }
  }, [email]);

  // Preload critical animations
  useEffect(() => {
    const preload = () => {
      // Force GPU acceleration for smooth animations
      const style = document.createElement('style');
      style.textContent = `
        .gpu-accelerate {
          transform: translateZ(0);
          backface-visibility: hidden;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `;
      document.head.appendChild(style);
    };
    preload();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/95 to-black text-white overflow-x-hidden">
      {/* Optimized background with reduced elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-3xl -top-32 -left-32 animate-pulse" />
        <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-32 -right-32 animate-pulse delay-1000" />
      </div>

      <div className="relative z-10">
        {/* Header - Optimized for mobile */}
        <header className="container mx-auto px-4 sm:px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
              <Brain className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              WorkZen Ai
            </h1>
          </div>
          <button 
            className="px-4 py-2 md:px-6 md:py-2 bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-label="Join waitlist"
          >
            <span className="hidden sm:inline">Join Waitlist</span>
            <span className="sm:hidden">Join</span>
          </button>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-4 sm:px-6 py-10 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30 mb-6 md:mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" aria-hidden="true" />
            <span className="text-xs md:text-sm text-purple-300">Currently Building • Coming Soon</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Your Work,
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Automated by AI
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl md:max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed">
            WorkZen Ai watches how your team works, learns patterns, and automatically creates tasks, 
            workflows, and reminders. Say goodbye to manual project management.
          </p>

          {/* Build Progress - Optimized animations */}
          <div className="max-w-2xl mx-auto mb-12 md:mb-16">
            <div className="bg-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm border border-white/10 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base md:text-lg font-semibold flex items-center gap-2">
                  <GitBranch className="w-4 h-4 md:w-5 md:h-5 text-purple-400" aria-hidden="true" />
                  Build Progress
                </h3>
                <span className="text-xl md:text-2xl font-bold text-purple-400 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {progress.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 md:h-3 mb-6 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full transition-transform duration-300 gpu-accelerate"
                  style={{ transform: `translateX(${progress - 100}%)` }}
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>
              <div className="space-y-3">
                {buildStatus.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{item.label}</span>
                    <span 
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        item.status === 'complete' 
                          ? 'bg-green-500/20 text-green-400' 
                          : item.status === 'building' 
                          ? 'bg-yellow-500/20 text-yellow-400 animate-pulse' 
                          : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {item.status === 'complete' ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Complete
                        </span>
                      ) : item.status === 'building' ? (
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3" /> Building...
                        </span>
                      ) : (
                        '○ Pending'
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features Grid - Lazy loading optimized */}
          <section aria-label="Features" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto mb-16 md:mb-20">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`p-5 md:p-6 rounded-2xl backdrop-blur-sm border transition-all duration-500 transform ${
                  activeFeature === idx
                    ? 'bg-white/10 border-white/30 scale-[1.02] shadow-2xl'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:scale-[1.01]'
                } gpu-accelerate`}
                onMouseEnter={() => {
                  if (featureIntervalRef.current) {
                    clearInterval(featureIntervalRef.current);
                  }
                  setActiveFeature(idx);
                }}
                onMouseLeave={() => {
                  featureIntervalRef.current = setInterval(() => {
                    setActiveFeature(prev => (prev + 1) % 6);
                  }, 4000);
                }}
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg animate-float`}>
                  {feature.icon}
                </div>
                <h3 className="text-base md:text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </section>

          {/* How It Works */}
          <section aria-label="How it works" className="max-w-5xl mx-auto mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12">How It Works</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {howItWorks.map((step, idx) => (
                <div key={idx} className="relative p-4 md:p-0">
                  <div className="text-4xl md:text-6xl font-bold text-purple-500/20 mb-2 md:mb-4">{step.num}</div>
                  <h3 className="text-base md:text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-xs md:text-sm">{step.desc}</p>
                  {idx < 3 && (
                    <div className="hidden md:block absolute top-8 -right-4 w-8 h-0.5 bg-gradient-to-r from-purple-500 to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* CTA - Enhanced form */}
          <div className="bg-gradient-to-r from-purple-500/20 via-pink-500/10 to-blue-500/20 rounded-3xl p-6 md:p-12 backdrop-blur-sm border border-white/20 shadow-2xl">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">Be Among the First</h2>
            <p className="text-gray-300 mb-6 md:mb-8 text-base md:text-lg">
              Join our waitlist and get early access when we launch
            </p>
            
            {isSubmitted ? (
              <div className="max-w-md mx-auto p-4 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center gap-3 animate-float">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span className="text-green-400 font-medium">You're on the list! We'll notify you soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg backdrop-blur-sm focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all"
                    required
                    aria-label="Email address for waitlist"
                  />
                </div>
                <button 
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Notify Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            
            <p className="text-gray-400 text-sm mt-6">
              Join <span className="text-purple-400 font-semibold">1,234+</span> teams already waiting
            </p>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 sm:px-6 py-8 md:py-12 mt-12 md:mt-20 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow">
                <a href="https://private-chat-swart.vercel.app/"><Brain className="w-5 h-5" aria-hidden="true" /></a>
              </div>
              <span className="font-semibold text-lg">WorkZen Ai</span>
            </div>
            <p className="text-gray-400 text-sm text-center md:text-right">
              © 2024 WorkZen Ai. Building the future of work automation.
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> • </span>
              All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
