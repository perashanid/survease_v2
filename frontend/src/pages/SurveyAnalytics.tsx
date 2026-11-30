import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SurveyService as surveyService } from '../services/surveyService';
import { useToast } from '../components/shared/ToastContainer';
import {
  BarChart2,
  Users,
  Clock,
  Calendar,
  Layers,
  ArrowLeft,
  Sparkles,
  Download,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const SurveyAnalytics: React.FC = () => {
  const { surveyId } = useParams<{ surveyId: string }>();
  const toast = useToast();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);

  const fetchAnalytics = useCallback(async () => {
    if (!surveyId) return;
    try {
      setLoading(true);
      const res = await surveyService.getSurveyAnalytics(surveyId);
      setData(res);
    } catch (err: any) {
      console.error(err);
      toast.error('Failed to load survey analytics');
    } finally {
      setLoading(false);
    }
  }, [surveyId, toast]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const exportJSON = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `survey-analytics-${surveyId}.json`;
    a.click();
    toast.success('Analytics exported to JSON');
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="spinner mb-4" />
        <p className="text-xs text-slate-500 font-medium">Computing analytics data...</p>
      </div>
    );
  }

  if (!data || !data.survey) {
    return (
      <div className="max-w-md mx-auto py-16 text-center">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No analytics data found</h3>
        <Link to="/dashboard" className="btn-primary mt-4 px-4 py-2 text-xs font-semibold inline-block">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const { survey, analytics } = data;
  const questions = analytics?.questionAnalytics || [];
  const currentQ = questions[selectedQuestionIdx];

  const chartData = currentQ?.optionBreakdown?.map((item: any) => ({
    name: item.option,
    count: item.count,
    percentage: item.percentage,
  })) || currentQ?.ratingBreakdown?.map((item: any) => ({
    name: `${item.rating} Stars`,
    count: item.count,
    percentage: item.percentage,
  })) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <Link
            to="/dashboard"
            className="btn-secondary px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {survey.title}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Created on {new Date(survey.created_at).toLocaleDateString()} by {survey.author?.name || 'Creator'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/analytics-selector/${surveyId}`}
            className="btn-secondary px-4 py-2 text-xs font-semibold flex items-center gap-1.5"
          >
            <Layers className="w-4 h-4 text-emerald-500" />
            <span>Switch Dashboard View</span>
          </Link>

          <button
            onClick={exportJSON}
            className="btn-primary px-4 py-2 text-xs font-semibold flex items-center gap-1.5 shadow-glow"
          >
            <Download className="w-4 h-4" />
            <span>Export Data</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-8">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>Total Completed Responses</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics?.totalResponses || 0}
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>Completion Rate</span>
            <CheckCircle2 className="w-4 h-4 text-teal-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {Math.round(analytics?.completionRate || 100)}%
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>Avg Completion Time</span>
            <Clock className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics?.averageCompletionTime
              ? `${Math.round(analytics.averageCompletionTime)}s`
              : 'N/A'}
          </p>
        </div>
      </div>

      {/* Questions Analysis Tabs & Chart */}
      {questions.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Question Selector List (1 Col) */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Questions ({questions.length})
            </h3>
            {questions.map((q: any, idx: number) => (
              <button
                key={q.questionId}
                onClick={() => setSelectedQuestionIdx(idx)}
                className={`w-full p-4 rounded-2xl text-left border text-xs font-medium transition-all flex items-center justify-between ${
                  selectedQuestionIdx === idx
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-500'
                }`}
              >
                <div className="flex items-center gap-2 line-clamp-1 pr-2">
                  <span className="font-bold">Q{idx + 1}.</span>
                  <span className="truncate">{q.question}</span>
                </div>
                <span className="text-[10px] opacity-75 shrink-0">{q.responseCount} res</span>
              </button>
            ))}
          </div>

          {/* Question Deep-Dive Chart & Breakdown (2 Cols) */}
          <div className="lg:col-span-2 p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-5">
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Question Breakdown · {currentQ?.type}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                    {currentQ?.question}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {currentQ?.responseCount || 0} responses
                </span>
              </div>

              {chartData.length > 0 ? (
                <div className="h-64 w-full my-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderRadius: '12px',
                          border: '1px solid #1e293b',
                          color: '#fff',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" fill="#10b981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : currentQ?.sampleResponses?.length ? (
                <div className="space-y-2 my-4">
                  <p className="text-xs font-semibold text-slate-500 mb-2">Sample qualitative responses:</p>
                  {currentQ.sampleResponses.map((sample: string, sIdx: number) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                    >
                      "{sample}"
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-12 text-center">
                  No responses recorded yet for this question.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SurveyAnalytics;
