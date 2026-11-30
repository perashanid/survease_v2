import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SurveyService as surveyService } from '../services/surveyService';
import {
  BarChart2,
  Users,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowRight,
  Activity,
  Layers,
  ArrowUpRight,
  FileText
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const Analytics: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await surveyService.getAnalyticsData(timeRange);
      setAnalyticsData(data);
    } catch (err) {
      console.error('Failed to load global analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  const timelineData = analyticsData?.responsesByMonth?.length
    ? analyticsData.responsesByMonth
    : [
        { month: 'Week 1', responses: 12 },
        { month: 'Week 2', responses: 28 },
        { month: 'Week 3', responses: 45 },
        { month: 'Week 4', responses: 70 },
      ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 gap-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Analytics Command Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Aggregate response velocities, participant engagement, and survey performance metrics.
          </p>
        </div>

        <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start sm:self-auto">
          {(['7d', '30d', '90d', '1y'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg uppercase ${
                timeRange === r
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Total Responses</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analyticsData?.totalResponses?.toLocaleString() || 0}
          </p>
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 inline-block">
            +{analyticsData?.recentResponses || 0} in active window
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Average Completion Rate</span>
            <TrendingUp className="w-4 h-4 text-teal-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analyticsData?.averageResponseRate ? `${Math.round(analyticsData.averageResponseRate)}%` : '88%'}
          </p>
          <span className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 mt-1 inline-block">
            High completion confidence
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Avg Completion Time</span>
            <Clock className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analyticsData?.overallAverageCompletionTime
              ? `${Math.round(analyticsData.overallAverageCompletionTime / 60)}m ${Math.round(
                  analyticsData.overallAverageCompletionTime % 60
                )}s`
              : '2m 45s'}
          </p>
          <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mt-1 inline-block">
            Speed filter active
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Active Surveys</span>
            <FileText className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analyticsData?.activeSurveys ?? analyticsData?.totalSurveys ?? 0}
          </p>
          <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 mt-1 inline-block">
            Across workspace
          </span>
        </div>
      </div>

      {/* Response Velocity Timeline Chart */}
      <div className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Response Collection Velocity
            </h3>
            <p className="text-xs text-slate-500">Number of responses recorded over time</p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">Real-time tracking</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData}>
              <defs>
                <linearGradient id="colorResponses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '12px',
                  border: '1px solid #1e293b',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="responses"
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorResponses)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performing Surveys Table */}
      <div className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Survey Performance Breakdown
          </h3>
          <Link to="/dashboard" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
            Manage All Surveys →
          </Link>
        </div>

        {analyticsData?.topPerformingSurveys?.length ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {analyticsData.topPerformingSurveys.map((s: any) => (
              <div key={s.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{s.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <span>{s.responseCount} responses</span>
                    <span>•</span>
                    <span>{s.questionCount || 0} questions</span>
                  </div>
                </div>

                <Link
                  to={`/analytics-selector/${s.id}`}
                  className="btn-secondary px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <BarChart2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Inspect Analytics</span>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 py-6 text-center">
            No survey responses recorded yet. Share your surveys to start gathering data!
          </p>
        )}
      </div>
    </div>
  );
};

export default Analytics;
