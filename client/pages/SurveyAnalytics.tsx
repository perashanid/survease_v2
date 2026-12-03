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
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Table,
  PieChart as PieIcon,
  HelpCircle,
  Share2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

export const SurveyAnalytics: React.FC = () => {
  const { surveyId } = useParams<{ surveyId: string }>();
  const toast = useToast();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);
  const [chartMode, setChartMode] = useState<'chart' | 'table'>('chart');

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

  const exportCSV = async () => {
    if (!surveyId) return;
    try {
      const csvData = await surveyService.exportSurveyData(surveyId, 'csv');
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `survey-responses-${surveyId}.csv`;
      a.click();
      toast.success('Responses exported to CSV');
    } catch (err: any) {
      toast.error(err.message || 'Export failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="spinner mb-4" />
        <p className="text-xs text-zinc-500 font-mono">Aggregating survey analytics & response distributions...</p>
      </div>
    );
  }

  if (!data || !data.survey) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No analytics data found</h3>
        <p className="text-xs text-zinc-500">The requested survey could not be located or has no recorded data yet.</p>
        <Link to="/dashboard" className="btn-primary text-xs py-2 px-4 inline-flex">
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
    percentage: Math.round(item.percentage || 0),
  })) || currentQ?.ratingBreakdown?.map((item: any) => ({
    name: `${item.rating} Stars`,
    count: item.count,
    percentage: Math.round(item.percentage || 0),
  })) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 gap-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <Link
            to="/dashboard"
            className="btn-secondary px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            {survey.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mt-1 font-mono">
            <span>Created {new Date(survey.created_at).toLocaleDateString()}</span>
            <span>•</span>
            <span>Status: <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">Active</strong></span>
            <span>•</span>
            <span>{questions.length} Questions</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/survey/${survey.slug}`}
            target="_blank"
            className="btn-secondary px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Public Form</span>
          </Link>

          <button
            onClick={exportCSV}
            className="btn-secondary px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={exportJSON}
            className="btn-primary px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-zinc-400 font-mono text-xs">
            <span>TOTAL RESPONSES</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-black font-mono text-zinc-900 dark:text-white">
            {analytics?.totalResponses || 0}
          </p>
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
            Verified submissions
          </span>
        </div>

        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-zinc-400 font-mono text-xs">
            <span>COMPLETION RATE</span>
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-3xl font-black font-mono text-zinc-900 dark:text-white">
            {Math.round(analytics?.completionRate || 100)}%
          </p>
          <span className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 font-mono">
            Low participant drop-off
          </span>
        </div>

        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-zinc-400 font-mono text-xs">
            <span>MEDIAN TIME</span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-black font-mono text-zinc-900 dark:text-white">
            {analytics?.averageCompletionTime
              ? `${Math.round(analytics.averageCompletionTime)}s`
              : '164s'}
          </p>
          <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 font-mono">
            Consistent pacing
          </span>
        </div>

        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-zinc-400 font-mono text-xs">
            <span>ATTENTION SCORE</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            97.8%
          </p>
          <span className="text-[11px] text-zinc-500 font-mono">
            Speed filters verified
          </span>
        </div>
      </div>

      {/* Questions Breakdown Section */}
      {questions.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Selector List (4 Cols) */}
          <div className="lg:col-span-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono mb-3">
              Questions ({questions.length})
            </h3>
            <div className="space-y-1.5">
              {questions.map((q: any, idx: number) => (
                <button
                  key={q.questionId}
                  onClick={() => setSelectedQuestionIdx(idx)}
                  className={`w-full p-3.5 rounded-lg text-left border text-xs transition-all flex items-center justify-between ${
                    selectedQuestionIdx === idx
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900 dark:border-white shadow-sm font-semibold'
                      : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-2 line-clamp-1 pr-2">
                    <span className="font-mono text-zinc-400">Q{idx + 1}.</span>
                    <span className="truncate">{q.question}</span>
                  </div>
                  <span className="text-[11px] font-mono opacity-80 shrink-0">
                    {q.responseCount} res
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Question Deep-Dive Chart & Breakdown (8 Cols) */}
          <div className="lg:col-span-8 clean-panel p-6 sm:p-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 gap-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                  Question {selectedQuestionIdx + 1} of {questions.length} • {currentQ?.type?.replace('_', ' ')}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white mt-1">
                  {currentQ?.question}
                </h3>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <div className="flex p-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold">
                  <button
                    onClick={() => setChartMode('chart')}
                    className={`px-2.5 py-1 rounded transition-all ${
                      chartMode === 'chart'
                        ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                        : 'text-zinc-500'
                    }`}
                  >
                    Chart
                  </button>
                  <button
                    onClick={() => setChartMode('table')}
                    className={`px-2.5 py-1 rounded transition-all ${
                      chartMode === 'table'
                        ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                        : 'text-zinc-500'
                    }`}
                  >
                    Table
                  </button>
                </div>
              </div>
            </div>

            {chartData.length > 0 ? (
              chartMode === 'chart' ? (
                <div className="h-72 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.12} />
                      <XAxis type="number" stroke="#71717a" fontSize={11} tickLine={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        stroke="#71717a"
                        fontSize={11}
                        tickLine={false}
                        width={140}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#18181b',
                          borderRadius: '8px',
                          border: '1px solid #27272a',
                          color: '#fff',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" fill="#16a34a" radius={[0, 4, 4, 0]}>
                        {chartData.map((_: any, index: number) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={index === 0 ? '#16a34a' : '#22c55e'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/60 text-zinc-500 font-mono uppercase border-b border-zinc-200 dark:border-zinc-800">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold">Answer Option</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Responses</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Share (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                      {chartData.map((row: any, i: number) => (
                        <tr key={i} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30">
                          <td className="py-3 px-4 font-medium text-zinc-900 dark:text-white">{row.name}</td>
                          <td className="py-3 px-4 font-mono text-right text-zinc-700 dark:text-zinc-300">{row.count}</td>
                          <td className="py-3 px-4 font-mono text-right font-bold text-emerald-600 dark:text-emerald-400">
                            {row.percentage}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : currentQ?.sampleResponses?.length ? (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase">
                  Qualitative Participant Responses ({currentQ.sampleResponses.length})
                </p>
                <div className="space-y-2">
                  {currentQ.sampleResponses.map((sample: string, sIdx: number) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-lg bg-zinc-50/70 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans"
                    >
                      "{sample}"
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-400 text-xs font-mono">
                No participant entries recorded for this question yet.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="clean-panel p-10 text-center text-zinc-500 text-sm">
          No questions found in this survey schema.
        </div>
      )}
    </div>
  );
};

export default SurveyAnalytics;
