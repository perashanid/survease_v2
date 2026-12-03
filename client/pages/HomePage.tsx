import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { SurveyService } from '../services/surveyService';
import { Component as ModernHeroSection } from '../components/ui/modren-and-stunning-hero-section';
import {
  ArrowRight,
  Check,
  ShieldCheck,
  FileText,
  Clock,
  BarChart3,
  Layers,
  ArrowUpRight,
  Zap,
  Lock,
  Sliders,
  CheckCircle2,
  Sparkles,
  Users,
  Target,
  Activity,
  ChevronRight,
  Calculator,
  RefreshCw
} from 'lucide-react';

const STUDY_TYPEWRITER_OPTIONS = [
  "product feedback survey",
  "developer experience study",
  "market validation poll",
  "customer satisfaction NPS",
  "academic research thesis",
  "usability & UX benchmark",
  "social science experiment",
  "early-stage founder study",
  "employee engagement pulse",
  "consumer behavioral research",
];

export const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeSurveys, setActiveSurveys] = useState<any[]>([]);

  // Interactive Demo State
  const [demoSelected, setDemoSelected] = useState<number>(1);
  const [demoSubmitted, setDemoSubmitted] = useState<boolean>(false);
  const [demoTimer, setDemoTimer] = useState<number>(94);
  const [demoPoints, setDemoPoints] = useState<number>(35);

  // Reciprocal Calculator State
  const [calcSurveys, setCalcSurveys] = useState<number>(3);

  // Question Type Showcase State
  const [activeTab, setActiveTab] = useState<'mc' | 'likert' | 'nps' | 'matrix'>('mc');

  useEffect(() => {
    SurveyService.getPublicSurveys(1, 4)
      .then((data) => setActiveSurveys(data.surveys || []))
      .catch(() => { });

    // Interactive Demo Timer
    const timerInterval = setInterval(() => {
      setDemoTimer((prev) => (prev > 0 ? prev + 1 : 1));
    }, 1000);

    return () => clearInterval(timerInterval);
  }, []);

  const formatDemoTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDemoSubmit = () => {
    if (demoSubmitted) return;
    setDemoSubmitted(true);
    setDemoPoints((prev) => prev + 10);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Modern & Stunning Hero Section with Animated Crowd, Conic Orb & Interactive Composer */}
      <ModernHeroSection
        title="Research with participants who"
        highlightedText="actually care."
        subtitle="Stop paying for junk data from disengaged survey farms. SurvEase connects you with real peers, academics, and makers on a verified reciprocal exchange network."
        typewriterItems={STUDY_TYPEWRITER_OPTIONS}
        ctaPrimaryText={isAuthenticated ? "Create a Study" : "Start your research"}
        ctaPrimaryLink={isAuthenticated ? "/create" : "/surveys"}
        ctaSecondaryText="Explore Public Queue"
        ctaSecondaryLink="/surveys"
        composerPrefix="Let’s create a"
        composerButtonText="Launch"
      />

      {/* Real Metrics Strip with Tabular Precision */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-zinc-200 dark:border-zinc-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400 font-mono">Exchange Ratio</p>
            <p className="text-2xl sm:text-3xl font-bold font-mono text-zinc-900 dark:text-white">1 : 10</p>
            <p className="text-xs text-zinc-500">1 completed study yields ~10 return responses</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400 font-mono">Quality Verification</p>
            <p className="text-2xl sm:text-3xl font-bold font-mono text-emerald-600 dark:text-emerald-400">Automated</p>
            <p className="text-xs text-zinc-500">Speed filters & straight-liner analysis</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400 font-mono">Average Duration</p>
            <p className="text-2xl sm:text-3xl font-bold font-mono text-zinc-900 dark:text-white">3m 12s</p>
            <p className="text-xs text-zinc-500">Monitored completion timers</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400 font-mono">Data Portability</p>
            <p className="text-2xl sm:text-3xl font-bold font-mono text-zinc-900 dark:text-white">100% Export</p>
            <p className="text-xs text-zinc-500">Instant CSV, JSON, and visual breakdown</p>
          </div>
        </div>
      </section>

      {/* Tangible Interactive Product Demo Section */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
              Test how reciprocal verification works in real time
            </h2>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md">
            Click an answer below to simulate an active respondent session and observe the verification ledger award credits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Interactive Survey Widget */}
          <div className="lg:col-span-7 clean-panel p-6 sm:p-8 shadow-sm relative overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 mb-6 text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-subtle" />
                <span className="font-mono font-medium text-zinc-700 dark:text-zinc-300">
                  STUDY #284-B • RESEARCH SAMPLE
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                <span>Elapsed: {formatDemoTime(demoTimer)}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400 font-mono mb-1">
                  <span>Question 3 of 5</span>
                  <span>60% Completed</span>
                </div>
                <div className="w-full h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-4">
                  <div className="w-3/5 h-full bg-emerald-600 transition-all duration-300 rounded-full" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white">
                  How often do context switches during code reviews degrade your problem-solving depth?
                </h3>
              </div>

              <div className="space-y-2.5">
                {[
                  'Rarely or never (< 1 interruption daily)',
                  'Occasionally (2-4 interruptions daily)',
                  'Constantly (> 5 interruptions, significant fragmentation)',
                  'Not applicable / independent research',
                ].map((option, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setDemoSelected(idx);
                      setDemoSubmitted(false);
                    }}
                    className={`p-3.5 rounded-lg border text-sm flex items-center justify-between cursor-pointer transition-all duration-150 ${demoSelected === idx
                      ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 text-zinc-900 dark:text-white font-medium shadow-sm'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900'
                      }`}
                  >
                    <span>{option}</span>
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${demoSelected === idx
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-zinc-300 dark:border-zinc-700'
                        }`}
                    >
                      {demoSelected === idx && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action and verification indicator */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Quality algorithm verifying response pacing</span>
                </div>

                <button
                  onClick={handleDemoSubmit}
                  disabled={demoSubmitted}
                  className={`btn-primary text-xs py-2 px-4 transition-all ${demoSubmitted ? 'bg-emerald-800 cursor-default opacity-90' : ''
                    }`}
                >
                  {demoSubmitted ? (
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Submitted (+10 Pts Awarded)
                    </span>
                  ) : (
                    <span>Submit & Claim 10 Points</span>
                  )}
                </button>
              </div>

              {demoSubmitted && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs text-emerald-700 dark:text-emerald-400 flex items-center justify-between animate-fade-in">
                  <span>Success! 10 reciprocal credits added to your researcher wallet.</span>
                  <button
                    onClick={() => setDemoSubmitted(false)}
                    className="font-semibold underline hover:text-emerald-800 dark:hover:text-emerald-300"
                  >
                    Reset test
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column (5 cols): Live Ledger & Quality Shield */}
          <div className="lg:col-span-5 space-y-4">
            <div className="clean-panel p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">
                  Reciprocal Ledger
                </h3>
                <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  Balance: {demoPoints} pts
                </span>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-800/30">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">Answered Study #201</p>
                    <p className="text-[11px] text-zinc-400">Verified • 4m 10s duration</p>
                  </div>
                  <span className="text-emerald-600 font-bold">+10 pts</span>
                </div>

                <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-800/30">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">Answered Boosted #189</p>
                    <p className="text-[11px] text-zinc-400">High-priority participant bonus</p>
                  </div>
                  <span className="text-emerald-600 font-bold">+25 pts</span>
                </div>

                {demoSubmitted && (
                  <div className="p-3 rounded-lg border border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-950/20 flex justify-between items-center animate-fade-in">
                    <div>
                      <p className="font-semibold text-emerald-800 dark:text-emerald-300">Answered Study #284-B</p>
                      <p className="text-[11px] text-emerald-600/80">Interactive test session</p>
                    </div>
                    <span className="text-emerald-600 font-bold">+10 pts</span>
                  </div>
                )}

                <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-800/30">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">Boost Applied to Study #302</p>
                    <p className="text-[11px] text-zinc-400">Promoted to top feed</p>
                  </div>
                  <span className="text-zinc-500 font-bold">-20 pts</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                <span className="text-zinc-500">Unlocks for your study</span>
                <span className="font-bold text-zinc-900 dark:text-white font-mono">
                  ~{demoPoints} targeted peer responses
                </span>
              </div>
            </div>

            {/* Quality control rules */}
            <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-2 text-xs text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-900">
              <p className="font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Automated Integrity Verification</span>
              </p>
              <p>• Straight-line response detection prevents random survey clicking.</p>
              <p>• Completion time outliers (&lt; 20% of median) are rejected from credit awards.</p>
              <p>• Cryptographically hashed tokens prevent multiple submissions with zero personally identifiable data leakage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reciprocal Calculator Section */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="clean-panel p-8 sm:p-10 relative overflow-hidden bg-gradient-to-b from-zinc-50/60 to-white dark:from-zinc-900 dark:to-zinc-900/90">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
              Calculate your research return
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              See exactly how many responses you will receive based on your participation in peer surveys.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center">
            {/* Slider control */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex justify-between items-center text-sm font-semibold text-zinc-900 dark:text-white">
                <span>Surveys you participate in:</span>
                <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                  {calcSurveys} {calcSurveys === 1 ? 'survey' : 'surveys'}
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={calcSurveys}
                onChange={(e) => setCalcSurveys(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />

              <div className="flex justify-between text-[11px] text-zinc-400 font-mono">
                <span>1 study (~3 mins)</span>
                <span>5 studies (~15 mins)</span>
                <span>10 studies (~30 mins)</span>
              </div>
            </div>

            {/* Results Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-1">
                <span className="text-xs text-zinc-400 font-mono uppercase">Points Earned</span>
                <p className="text-3xl font-black font-mono text-zinc-900 dark:text-white">
                  +{calcSurveys * 10}
                </p>
                <p className="text-[11px] text-zinc-500">Credited automatically</p>
              </div>

              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-1">
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono uppercase font-semibold">
                  Return Responses
                </span>
                <p className="text-3xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                  ~{calcSurveys * 10}
                </p>
                <p className="text-[11px] text-zinc-500">Targeted peer replies</p>
              </div>

              <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-1">
                <span className="text-xs text-zinc-400 font-mono uppercase">Est. Completion</span>
                <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white">
                  {calcSurveys <= 3 ? '< 8 hours' : calcSurveys <= 6 ? '< 1 day' : '2-3 days'}
                </p>
                <p className="text-[11px] text-zinc-500">Vs. 2+ weeks on public forums</p>
              </div>

              <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-1">
                <span className="text-xs text-zinc-400 font-mono uppercase">Cost to you</span>
                <p className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                  $0.00
                </p>
                <p className="text-[11px] text-zinc-500">Zero subscription fees</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Question Types & Capabilities Tabs */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Built for modern researchers and product teams
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
            Collect precise data with purpose-built question primitives that render cleanly on mobile and desktop.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
            {(
              [
                { id: 'mc', label: 'Multiple Choice' },
                { id: 'likert', label: 'Likert Scale (1-5)' },
                { id: 'nps', label: 'Net Promoter (0-10)' },
                { id: 'matrix', label: 'Rating Matrix' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === tab.id
                  ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="clean-panel p-8 max-w-3xl mx-auto">
          {activeTab === 'mc' && (
            <div className="space-y-4 animate-fade-in">
              <span className="text-xs font-mono text-zinc-400">SINGLE & MULTI-SELECT</span>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                Which primary operating system do your participants develop on?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {['macOS (Apple Silicon)', 'Ubuntu / Debian Linux', 'Windows 11 / WSL2', 'Arch / Fedora'].map(
                  (os, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm hover:border-zinc-300 dark:hover:border-zinc-700 flex items-center justify-between"
                    >
                      <span>{os}</span>
                      <div className="w-4 h-4 rounded-full border border-zinc-300 dark:border-zinc-700" />
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {activeTab === 'likert' && (
            <div className="space-y-4 animate-fade-in">
              <span className="text-xs font-mono text-zinc-400">5-POINT LIKERT AGREEMENT</span>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                "The current onboarding documentation provided sufficient guidance to run our local environment."
              </h4>
              <div className="grid grid-cols-5 gap-2 pt-2 text-center text-xs">
                {['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'].map((label, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-emerald-600 cursor-pointer flex flex-col items-center justify-center gap-1.5 transition-colors"
                  >
                    <span className="font-bold text-sm text-zinc-900 dark:text-white">{i + 1}</span>
                    <span className="text-[10px] text-zinc-500 leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'nps' && (
            <div className="space-y-4 animate-fade-in">
              <span className="text-xs font-mono text-zinc-400">NET PROMOTER SCORE (0 - 10)</span>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                How likely are you to recommend SurvEase to a fellow researcher or colleague?
              </h4>
              <div className="grid grid-cols-11 gap-1 pt-2 text-center">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <div
                    key={num}
                    className={`p-2.5 rounded border text-xs font-bold font-mono transition-colors cursor-pointer ${num >= 9
                      ? 'border-emerald-500/40 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20'
                      : num <= 6
                        ? 'border-zinc-200 dark:border-zinc-800 text-zinc-600 hover:border-zinc-400'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white hover:border-zinc-400'
                      }`}
                  >
                    {num}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[11px] text-zinc-400 font-mono">
                <span>0 = Not likely at all</span>
                <span>10 = Extremely likely</span>
              </div>
            </div>
          )}

          {activeTab === 'matrix' && (
            <div className="space-y-4 animate-fade-in">
              <span className="text-xs font-mono text-zinc-400">RATING MATRIX GRID</span>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                Rate your satisfaction across platform dimensions:
              </h4>
              <div className="space-y-2 pt-2 text-xs">
                {['Response Velocity', 'Data Cleanliness', 'Export Simplicity'].map((row, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-between"
                  >
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">{row}</span>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className="w-6 h-6 flex items-center justify-center rounded border border-zinc-200 dark:border-zinc-700 font-mono text-xs hover:border-emerald-600 cursor-pointer"
                        >
                          {star}★
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Real Open Surveys Feed: Direct utility */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
              Studies currently seeking peer respondents
            </h2>
          </div>
          <Link
            to="/surveys"
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 hover:underline"
          >
            <span>View all public surveys</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {activeSurveys.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeSurveys.map((survey) => (
              <div
                key={survey.id}
                className="interactive-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-2.5">
                    <span className="font-mono">
                      {survey.questions?.length || 0} questions
                    </span>
                    <span className="font-mono text-zinc-500">
                      {survey.response_count || 0} answered
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-1">
                    {survey.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-1.5 leading-relaxed">
                    {survey.description || 'Participation helps a fellow researcher gather essential sample data.'}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>+10 pts reward</span>
                  </div>
                  <Link
                    to={`/survey/${survey.slug}`}
                    className="text-xs font-semibold text-zinc-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 transition-colors"
                  >
                    <span>Participate</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="clean-panel p-10 text-center text-zinc-500 text-sm">
            <p>No active public surveys at this exact moment.</p>
            <Link to="/create" className="btn-primary mt-4 inline-flex">
              Publish the First Study
            </Link>
          </div>
        )}
      </section>

      {/* High-Impact Bottom Call to Action */}
      <section className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Ready to collect clean, verified study responses?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-xl mx-auto">
            Create your study in minutes. Share the public link or exchange responses with fellow researchers.
          </p>
          <div className="pt-2 flex justify-center items-center gap-3">
            <Link to="/create" className="btn-primary py-2.5 px-6">
              Create a Study Now
            </Link>
            <Link to="/surveys" className="btn-secondary py-2.5 px-6">
              Explore Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
