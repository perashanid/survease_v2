import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SurveyService as surveyService } from '../services/surveyService';
import {
  BarChart2,
  TrendingUp,
  Activity,
  Layers,
  ArrowRight,
  ShieldAlert,
  ArrowLeft
} from 'lucide-react';

export const AnalyticsSelector: React.FC = () => {
  const { surveyId } = useParams<{ surveyId: string }>();
  const [surveyTitle, setSurveyTitle] = useState('Survey Analytics');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (surveyId) {
      loadSurvey();
    }
  }, [surveyId]);

  const loadSurvey = async () => {
    try {
      setLoading(true);
      const surveys = await surveyService.getUserSurveys();
      const s = surveys.find((item) => item.id === surveyId);
      if (s) setSurveyTitle(s.title);
    } catch {
      // Non-critical
    } finally {
      setLoading(false);
    }
  };

  const options = [
    {
      title: 'Standard Analytics',
      desc: 'Response rates, completion overview, question breakdowns, and timeline tracking.',
      icon: <BarChart2 className="w-6 h-6 text-emerald-500" />,
      link: `/survey-analytics/${surveyId}`,
      badge: 'Recommended',
    },
    {
      title: 'Basic Analytics',
      desc: 'Fast overview of high-level response counters, trendlines, and completion ratios.',
      icon: <TrendingUp className="w-6 h-6 text-blue-500" />,
      link: `/basic-analytics/${surveyId}`,
    },
    {
      title: 'Enhanced Visualizations',
      desc: 'Heatmaps, funnel drop-off analysis, demographic distribution, and device metrics.',
      icon: <Layers className="w-6 h-6 text-purple-500" />,
      link: `/enhanced-analytics/${surveyId}`,
    },
    {
      title: 'Advanced & Correlations',
      desc: 'Statistical correlation matrices, cross-question filtering, and response patterns.',
      icon: <Activity className="w-6 h-6 text-teal-500" />,
      link: `/advanced-analytics/${surveyId}`,
    },
    {
      title: 'Attention & Quality Detector',
      desc: 'Detect speeders, straight-liners, automated bots, and verify data authenticity.',
      icon: <ShieldAlert className="w-6 h-6 text-amber-500" />,
      link: `/attention-analytics/${surveyId}`,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full animate-fade-in">
      <Link
        to="/dashboard"
        className="btn-secondary px-3.5 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Dashboard</span>
      </Link>

      <div className="pb-8 border-b border-slate-200 dark:border-slate-800 mb-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Analytics Suite
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Select a dashboard tier to analyze <strong className="text-slate-800 dark:text-slate-200 font-semibold">{surveyTitle}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {options.map((opt, idx) => (
          <Link
            key={idx}
            to={opt.link}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-card-hover transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                  {opt.icon}
                </div>
                {opt.badge && (
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    {opt.badge}
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {opt.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                {opt.desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsSelector;
