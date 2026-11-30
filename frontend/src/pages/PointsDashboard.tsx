import React from 'react';
import { useNavigate } from 'react-router-dom';
import PointsBalance from '../components/reciprocal/PointsBalance';
import PointsHistory from '../components/reciprocal/PointsHistory';
import { ArrowLeft, Zap, Award, Flame, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';

export const PointsDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 w-full animate-fade-in">
      <button
        onClick={() => navigate('/dashboard')}
        className="btn-secondary px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Dashboard</span>
      </button>

      <div className="pb-8 border-b border-slate-200 dark:border-slate-800 mb-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Points & Boosts Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Earn points by participating in community surveys. Spend points to boost your own surveys to top priority.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2">
          <PointsBalance />
        </div>

        {/* How It Works Card */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-white to-white dark:via-slate-900 dark:to-slate-900 border border-emerald-500/20 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold mb-4 shadow-glow">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              How Points Work
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">•</span>
                <span>Complete standard surveys: earn +10 pts</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-500 font-bold">•</span>
                <span>Complete boosted surveys: earn up to +50 pts</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-500 font-bold">•</span>
                <span>Boost your survey: 10 pts/day for 2x velocity</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => navigate('/surveys/boosted')}
            className="mt-6 btn-primary py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2"
          >
            <Flame className="w-3.5 h-3.5 text-amber-300 fill-current" />
            <span>Earn Boost Points</span>
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <PointsHistory limit={50} />
    </div>
  );
};

export default PointsDashboard;
