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
        className="btn-secondary px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Dashboard</span>
      </button>

      <div className="pb-8 border-b border-zinc-200 dark:border-zinc-800 mb-8">
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Points & Boosts Dashboard
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Earn points by participating in community surveys. Spend points to boost your own surveys to top priority.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2">
          <PointsBalance />
        </div>

        {/* How It Works Card */}
        <div className="clean-panel p-6 flex flex-col justify-between">
          <div>
            <div className="w-9 h-9 rounded-lg bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold mb-4">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">
              Reciprocal Economy Rules
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold font-mono">+10</span>
                <span>Points earned per standard survey completed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-bold font-mono">+25</span>
                <span>Points earned per boosted survey completed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-zinc-400 font-bold font-mono">-10</span>
                <span>Points per day to boost your study to top priority</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => navigate('/surveys/boosted')}
            className="mt-6 btn-primary py-2 px-4 text-xs font-semibold flex items-center justify-center gap-2"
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
