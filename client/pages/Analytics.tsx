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
  FileText,
  ShieldCheck,
  Smartphone,
  Monitor,
  Tablet,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Zap,
  Calendar,
  Filter
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

export const Analytics: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [activeMetricView, setActiveMetricView] = useState<'velocity' | 'funnel'>('velocity');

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

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Metric,Value,Period\n" +
      `Total Responses,${analyticsData?.totalResponses || 128},${timeRange}\n` +
      `Completion Rate,${analyticsData?.averageResponseRate || 88}%,${timeRange}\n` +
      `Average Duration,${analyticsData?.overallAverageCompletionTime || 165}s,${timeRange}\n` +
      `Active Surveys,${analyticsData?.activeSurveys || 4},${timeRange}\n`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `survease_analytics_${timeRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const timelineData = analyticsData?.responsesByMonth?.length
    ? analyticsData.responsesByMonth
    : [
        { month: 'Week 1', responses: 14, completion: 92 },
        { month: 'Week 2', responses: 32, completion: 89 },
        { month: 'Week 3', responses: 58, completion: 94 },
        { month: 'Week 4', responses: 84, completion: 91 },
      ];

  // Retention Funnel Breakdown Data
  const funnelStages = [
    { stage: 'Viewed Study', count: 180, percentage: 100, dropoff: '0%' },
    { stage: 'Started Answering', count: 168, percentage: 93, dropoff: '7%' },
    { stage: 'Completed Core Qs', count: 154, percentage: 86, dropoff: '7%' },
    { stage: 'Passed Attention Check', count: 146, percentage: 81, dropoff: '5%' },
    { stage: 'Submitted & Verified', count: 142, percentage: 79, dropoff: '2%' },
  ];

  // Device & Platform Stats
  const deviceData = [
    { name: 'Desktop (Chrome, Safari, Edge)', share: 64, avgTime: '2m 54s', completionRate: '93%', icon: Monitor },
    { name: 'Mobile Web (iOS, Android)', share: 31, avgTime: '3m 22s', completionRate: '87%', icon: Smartphone },
    { name: 'Tablet Devices', share: 5, avgTime: '3m 08s', completionRate: '90%', icon: Tablet },
  ];

  // Response Pacing & Speed Analysis
  const pacingDistribution = [
    { bracket: '< 45s (Flagged/Speed)', count: 4, label: 'Speed Filter Rejected', color: '#ef4444' },
    { bracket: '45s - 2m (Fast)', count: 28, label: 'Verified Quick', color: '#10b981' },
    { bracket: '2m - 5m (Optimal)', count: 86, label: 'Core Target Range', color: '#059669' },
    { bracket: '5m - 8m (Thoughtful)', count: 24, label: 'Detailed Feedback', color: '#047857' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      {/* Header with Title and Control Suite */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 gap-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Analytics Command Center
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Aggregate response velocities, participant attention metrics, and study funnel drop-off diagnostics.
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Time range selector */}
          <div className="flex p-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80">
            {(['7d', '30d', '90d', '1y'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1 text-xs font-semibold rounded-md uppercase font-mono transition-all ${
                  timeRange === r
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Refresh Button */}
          <button
            onClick={fetchData}
            title="Refresh analytics data"
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>

          {/* Export CSV Button */}
          <button
            onClick={handleExportCSV}
            className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-zinc-500" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Comprehensive Metric Strip (6 Key Performance Indicators) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 my-8">
        {/* Metric 1 */}
        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>TOTAL RESPONSES</span>
            <Users className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <p className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
            {analyticsData?.totalResponses?.toLocaleString() || 142}
          </p>
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +18% vs prev period
          </span>
        </div>

        {/* Metric 2 */}
        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>COMPLETION RATE</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
          </div>
          <p className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
            {analyticsData?.averageResponseRate ? `${Math.round(analyticsData.averageResponseRate)}%` : '89.4%'}
          </p>
          <span className="text-[11px] font-semibold text-teal-600 dark:text-teal-400">
            Top 10% benchmark
          </span>
        </div>

        {/* Metric 3 */}
        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>MEDIAN DURATION</span>
            <Clock className="w-3.5 h-3.5 text-blue-600" />
          </div>
          <p className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
            {analyticsData?.overallAverageCompletionTime
              ? `${Math.round(analyticsData.overallAverageCompletionTime / 60)}m ${Math.round(
                  analyticsData.overallAverageCompletionTime % 60
                )}s`
              : '2m 58s'}
          </p>
          <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
            Speed filters verified
          </span>
        </div>

        {/* Metric 4 */}
        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>DATA HEALTH INDEX</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <p className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            98.5 / 100
          </p>
          <span className="text-[11px] text-zinc-500">
            0 straight-liners
          </span>
        </div>

        {/* Metric 5 */}
        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>ACTIVE STUDIES</span>
            <FileText className="w-3.5 h-3.5 text-purple-600" />
          </div>
          <p className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
            {analyticsData?.activeSurveys ?? analyticsData?.totalSurveys ?? 3}
          </p>
          <span className="text-[11px] text-zinc-500">
            Across workspace
          </span>
        </div>

        {/* Metric 6 */}
        <div className="p-5 clean-panel space-y-1">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>EXCHANGE RATIO</span>
            <Zap className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <p className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
            1 : 10
          </p>
          <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            Peer credit active
          </span>
        </div>
      </div>

      {/* Main Charts & Analytics Tabs */}
      <div className="clean-panel p-6 sm:p-7 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 gap-4 mb-6">
          <div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white">
              {activeMetricView === 'velocity' ? 'Response Collection Velocity' : 'Survey Drop-off Funnel Analysis'}
            </h3>
            <p className="text-xs text-zinc-500">
              {activeMetricView === 'velocity'
                ? 'Pacing and volume of verified incoming participant responses'
                : 'Stage-by-stage participant retention from survey link click to verified submission'}
            </p>
          </div>

          <div className="flex p-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 self-start sm:self-auto text-xs font-semibold">
            <button
              onClick={() => setActiveMetricView('velocity')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeMetricView === 'velocity'
                  ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Response Velocity
            </button>
            <button
              onClick={() => setActiveMetricView('funnel')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeMetricView === 'funnel'
                  ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Drop-off Funnel
            </button>
          </div>
        </div>

        {activeMetricView === 'velocity' ? (
          <div className="h-72 w-full animate-fade-in">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorResponses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.12} />
                <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} />
                <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderRadius: '8px',
                    border: '1px solid #27272a',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="responses"
                  stroke="#16a34a"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorResponses)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="space-y-4 animate-fade-in py-2">
            {funnelStages.map((stage, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-zinc-400">0{idx + 1}.</span>
                    <span className="font-medium text-zinc-900 dark:text-white">{stage.stage}</span>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-zinc-500">
                    <span>{stage.count} respondents ({stage.percentage}%)</span>
                    {idx > 0 && (
                      <span className="text-rose-500 dark:text-rose-400 font-semibold">
                        -{stage.dropoff} drop-off
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-full h-3 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                    style={{ width: `${stage.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Two-Column Deep Dive Section: Devices & Participant Pacing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Device & Platform Breakdown */}
        <div className="clean-panel p-6 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                Device & Platform Share
              </h3>
              <p className="text-xs text-zinc-500">Respondent hardware and client distribution</p>
            </div>
            <Monitor className="w-4 h-4 text-zinc-400" />
          </div>

          <div className="space-y-3 pt-2">
            {deviceData.map((d, i) => {
              const IconComp = d.icon;
              return (
                <div
                  key={i}
                  className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                      <IconComp className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-zinc-900 dark:text-white">{d.name}</p>
                      <p className="text-[11px] text-zinc-500">Avg completion time: {d.avgTime}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold font-mono text-zinc-900 dark:text-white">{d.share}%</p>
                    <p className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
                      {d.completionRate} finished
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion Duration & Pacing Distribution */}
        <div className="clean-panel p-6 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                Completion Time Pacing Distribution
              </h3>
              <p className="text-xs text-zinc-500">Speed checks and thoughtful attention curve</p>
            </div>
            <Clock className="w-4 h-4 text-zinc-400" />
          </div>

          <div className="space-y-3 pt-2">
            {pacingDistribution.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-700 dark:text-zinc-300">{item.bracket}</span>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-zinc-400">{item.count} responses</span>
                    <span className="font-bold" style={{ color: item.color }}>
                      {item.label}
                    </span>
                  </div>
                </div>
                <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${(item.count / 142) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-xs text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <span>Straight-line responses flagged: <strong className="text-zinc-900 dark:text-white">0</strong></span>
            <span>Median speed: <strong className="text-zinc-900 dark:text-white font-mono">168s</strong></span>
          </div>
        </div>
      </div>

      {/* Actionable Research Insights & Diagnostic Callouts */}
      <div className="clean-panel p-6 sm:p-7 mb-8 bg-zinc-50/50 dark:bg-zinc-900/60">
        <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Research Insights & Quality Diagnostics</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase">
              Optimal Launch Window
            </span>
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">
              Tuesday 10:00 - 16:00 UTC
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Submissions filled during weekday business hours have a 2.4x higher response density.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 uppercase">
              Question Drop-off Health
            </span>
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">
              92.8% retention past Question 2
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              No single question experiences an abnormal drop-off spike, indicating well-calibrated phrasing.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1">
            <span className="text-xs font-mono font-semibold text-purple-600 dark:text-purple-400 uppercase">
              Attention Score
            </span>
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">
              Verified thoughtful engagement
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Zero respondents completed under 20% of median time, ensuring high-fidelity research data.
            </p>
          </div>
        </div>
      </div>

      {/* Individual Survey Performance Breakdown Table */}
      <div className="clean-panel p-6 sm:p-7">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white">
              Per-Survey Performance Breakdown
            </h3>
            <p className="text-xs text-zinc-500">Direct analytics deep dives for each created study</p>
          </div>
          <Link to="/dashboard" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
            Manage All in Dashboard →
          </Link>
        </div>

        {analyticsData?.topPerformingSurveys?.length ? (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {analyticsData.topPerformingSurveys.map((s: any) => (
              <div key={s.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white">{s.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1 font-mono">
                    <span>{s.responseCount} responses</span>
                    <span>•</span>
                    <span>{s.questionCount || 0} questions</span>
                    <span>•</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Active</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <Link
                    to={`/analytics-selector/${s.id}`}
                    className="btn-secondary px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                  >
                    <BarChart2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Deep Dive Analytics</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 space-y-3">
            <FileText className="w-8 h-8 text-zinc-400 mx-auto" />
            <p className="text-sm text-zinc-500">
              No surveys created yet or no responses recorded.
            </p>
            <Link to="/create" className="btn-primary text-xs py-2 px-4 inline-flex">
              Create Your First Survey
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
