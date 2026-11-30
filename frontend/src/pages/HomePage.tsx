import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { SurveyService } from '../services/surveyService';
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
  Lock
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeSurveys, setActiveSurveys] = useState<any[]>([]);

  useEffect(() => {
    SurveyService.getPublicSurveys(1, 4)
      .then((data) => setActiveSurveys(data.surveys || []))
      .catch(() => {});
  }, []);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Editorial Hero Section (Left-aligned, high contrast, zero gradient text) */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1]">
            A survey network where participants actually care.
          </h1>

          <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
            If you are running an academic study, product validation, or student research, getting responses shouldn't mean paying survey farms. SurvEase operates on an exchange protocol: fill 3 peer surveys in your domain, earn verified respondents for yours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={isAuthenticated ? '/create' : '/surveys'}
              className="btn-primary"
            >
              <span>{isAuthenticated ? 'Create a Survey' : 'Explore Open Studies'}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              to="/surveys/boosted"
              className="btn-secondary"
            >
              <span>View Boosted Queue</span>
            </Link>
          </div>
        </div>

        {/* Real Metrics Strip (Hairline dividers, tabular figures, no gradient text) */}
        <div className="mt-14 pt-8 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400">Exchange Ratio</p>
            <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">1 : 10</p>
            <p className="text-xs text-zinc-500 mt-0.5">3 surveys filled = ~30 return responses</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400">Quality Filter</p>
            <p className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">Automated</p>
            <p className="text-xs text-zinc-500 mt-0.5">Flags speeders & straight-liners</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400">Average Duration</p>
            <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">3m 12s</p>
            <p className="text-xs text-zinc-500 mt-0.5">Monitored completion timers</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400">Data Ownership</p>
            <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">100% Export</p>
            <p className="text-xs text-zinc-500 mt-0.5">Instant CSV, JSON, and reports</p>
          </div>
        </div>
      </section>

      {/* Asymmetric Product Deep Dive: Tangible interface instead of vague cards */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
            System Mechanics
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
            How reciprocal respondent verification works
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Tangible interactive survey demo */}
          <div className="lg:col-span-7 clean-panel p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 mb-6 text-xs text-zinc-500">
              <span className="font-mono">STUDY #284-B • RESEARCH SAMPLE</span>
              <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono">
                Timer: 01:42
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono font-semibold text-zinc-400">Question 3 of 7</span>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-white mt-1">
                  How often do context switches during code reviews degrade your problem-solving depth?
                </h3>
              </div>

              <div className="space-y-2">
                {[
                  'Rarely or never (< 1 interruption daily)',
                  'Occasionally (2-4 interruptions daily)',
                  'Constantly (> 5 interruptions, significant fragmentation)',
                  'Not applicable / independent research',
                ].map((option, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-lg border text-sm flex items-center justify-between cursor-pointer transition-colors ${
                      idx === 1
                        ? 'border-emerald-600 bg-emerald-50/40 dark:bg-emerald-950/20 text-zinc-900 dark:text-white font-medium'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <span>{option}</span>
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        idx === 1
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-zinc-300 dark:border-zinc-700'
                      }`}
                    >
                      {idx === 1 && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Attention verification indicator */}
              <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 rounded-lg flex items-start gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">Attention Check Active:</span>
                  <span className="ml-1">
                    Completion time and input consistency are verified before points are awarded.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): The Ledger of Earned vs Spent */}
          <div className="lg:col-span-5 space-y-4">
            <div className="clean-panel p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 font-mono mb-4">
                Reciprocal Ledger
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded border border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">Answered Study #201</p>
                    <p className="text-[11px] text-zinc-400">Verified • 4m 10s duration</p>
                  </div>
                  <span className="text-emerald-600 font-bold">+10 pts</span>
                </div>

                <div className="p-3 rounded border border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">Answered Boosted #189</p>
                    <p className="text-[11px] text-zinc-400">Bonus participant reward</p>
                  </div>
                  <span className="text-emerald-600 font-bold">+25 pts</span>
                </div>

                <div className="p-3 rounded border border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-zinc-50 dark:bg-zinc-800/40">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">Boost Applied to Study #302</p>
                    <p className="text-[11px] text-zinc-400">Promoted for 7 days</p>
                  </div>
                  <span className="text-zinc-500 font-bold">-35 pts</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-500">Net Return</span>
                <span className="font-bold text-zinc-900 dark:text-white font-mono">
                  35 verified peer responses received
                </span>
              </div>
            </div>

            {/* Quality control bullet points */}
            <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <p className="font-bold text-zinc-900 dark:text-white">Integrity Guardrails</p>
              <p>• Straight-line response detection prevents random clicking.</p>
              <p>• Completion time outliers (&lt; 20% median) are rejected from credit awards.</p>
              <p>• One-way hashed IP verification stops multiple entries without storing raw personal data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Open Surveys Feed: Direct utility */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
              Live Exchange
            </p>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Studies currently seeking participants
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
                className="p-5 clean-panel flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                    <span className="font-mono">
                      {survey.questions?.length || 0} questions
                    </span>
                    <span className="font-mono">
                      {survey.response_count || 0} answered
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-1">
                    {survey.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-1">
                    {survey.description || 'Participation helps a fellow researcher gather essential sample data.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
                    Earns +10 pts
                  </span>
                  <Link
                    to={`/survey/${survey.slug}`}
                    className="text-xs font-semibold text-zinc-900 dark:text-white hover:text-emerald-600 flex items-center gap-1"
                  >
                    <span>Participate</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center clean-panel">
            <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              Ready to post the first survey of the day?
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Create a survey in under 2 minutes and share it with the community.
            </p>
            <Link to="/create" className="btn-primary mt-4">
              Create New Survey
            </Link>
          </div>
        )}
      </section>

      {/* Clear, Minimalist Bottom Callout */}
      <section className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
            Get authentic answers on your next project.
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
            Free to create, distribute, and analyze. Join researchers collecting verified feedback today.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/create" className="btn-primary">
              Build a Survey
            </Link>
            <Link to="/surveys" className="btn-secondary">
              Browse Directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
