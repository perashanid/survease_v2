import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SurveyService as surveyService } from '../services/surveyService';
import { PointsBalance } from '../components/reciprocal/PointsBalance';
import { Zap, Clock, Users, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export const BoostedSurveys: React.FC = () => {
  const [surveys, setSurveys] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBoostedSurveys();
  }, []);

  const fetchBoostedSurveys = async () => {
    try {
      setLoading(true);
      const res = await surveyService.getPublicSurveys(1, 20);
      // Filter surveys that are boosted or highlight priority ones
      const boosted = (res.surveys || []).filter((s: any) => s.boost && s.boost.bonusPoints > 0);
      setSurveys(boosted.length > 0 ? boosted : (res.surveys || []).slice(0, 6));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 gap-6 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Boosted Surveys Exchange
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Complete high-priority surveys to earn bonus reciprocal points (+25 to +50 pts) and accelerate your own research visibility.
          </p>
        </div>

        <PointsBalance compact />
      </div>

      {/* Priority Banner Info */}
      <div className="my-6 p-4 rounded-xl border border-amber-500/20 bg-amber-50/40 dark:bg-amber-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200 font-mono">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-500 fill-current shrink-0" />
          <span>Boosted studies offer 2x to 5x standard points upon verified completion.</span>
        </div>
        <span className="font-semibold text-amber-600 dark:text-amber-400">
          Queue refresh: Active
        </span>
      </div>

      {/* Boosted Surveys List */}
      <div className="my-6">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="clean-panel p-6 animate-pulse space-y-4"
              >
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4" />
                <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2" />
                <div className="h-8 bg-zinc-100 dark:bg-zinc-800 rounded mt-6" />
              </div>
            ))}
          </div>
        ) : surveys.length === 0 ? (
          <div className="clean-panel p-12 text-center">
            <Zap className="w-10 h-10 text-amber-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-zinc-900 dark:text-white">No active boosted surveys in the queue</h3>
            <p className="text-xs text-zinc-500 mt-1 max-w-md mx-auto">
              Boost your own survey from the dashboard to feature it here and attract respondents at 3x speed.
            </p>
            <Link to="/dashboard" className="btn-primary text-xs py-2 px-4 mt-4 inline-flex">
              Go to Dashboard & Boost
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {surveys.map((survey) => (
              <div
                key={survey.id}
                className="interactive-card flex flex-col justify-between border-amber-500/30 hover:border-amber-500/60"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold font-mono text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      <span>+{survey.boost?.bonusPoints || 25} Bonus Pts</span>
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {survey.response_count || 0} answered
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-1 mb-1">
                    {survey.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {survey.description || 'Answer this priority study to unlock maximum reciprocal points.'}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>~3 mins</span>
                  </div>
                  <Link
                    to={`/survey/${survey.slug}`}
                    className="btn-primary text-xs py-1.5 px-3.5 flex items-center gap-1"
                  >
                    <span>Claim Points</span>
                    <ArrowRight className="w-3 h-3" />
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
