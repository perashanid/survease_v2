import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBoostedSurveys } from '../services/api';
import { Zap, Sparkles, ArrowRight, Award, Trophy, Users, CheckCircle2 } from 'lucide-react';
import PointsBalance from '../components/reciprocal/PointsBalance';

export const BoostedSurveys: React.FC = () => {
  const [surveys, setSurveys] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBoosted();
  }, []);

  const fetchBoosted = async () => {
    try {
      setLoading(true);
      const data = await getBoostedSurveys();
      setSurveys(data.surveys || []);
    } catch (err) {
      console.error('Failed to load boosted surveys:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 gap-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Boosted Surveys Exchange
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Complete high-priority surveys to earn extra community points and unlock faster responses for your own work.
          </p>
        </div>

        <PointsBalance compact />
      </div>

      {/* Boosted Surveys List */}
      <div className="my-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-4"
              >
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : surveys.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <Zap className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">No active boosted surveys right now</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
              Be the first to boost your survey! Boosted surveys appear here and offer participants bonus points for taking them.
            </p>
            <Link to="/dashboard" className="mt-5 inline-flex btn-primary px-5 py-2 text-xs font-semibold">
              Go to Dashboard & Boost
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {surveys.map((survey) => (
              <div
                key={survey.id}
                className="p-6 rounded-3xl bg-gradient-to-br from-amber-500/10 via-white to-white dark:via-slate-900 dark:to-slate-900 border border-amber-500/30 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      <span>+{survey.boost?.bonusPoints || 10} Bonus Pts</span>
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {survey.response_count || 0} filled
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 mb-1">
                    {survey.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                    {survey.description || 'Answer this boosted survey to earn bonus points.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                    Instant Reward
                  </span>
                  <Link
                    to={`/survey/${survey.slug}`}
                    className="btn-primary py-2 px-4 text-xs font-semibold flex items-center gap-1.5 shadow-glow"
                  >
                    <span>Earn Points</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BoostedSurveys;
