import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { SurveyService, Survey } from '../services/surveyService';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/shared/ToastContainer';
import PointsBalance from '../components/reciprocal/PointsBalance';
import BoostSurveyDialog from '../components/reciprocal/BoostSurveyDialog';
import {
  Plus,
  Search,
  Check,
  BarChart2,
  Trash2,
  Globe,
  Lock,
  Zap,
  ExternalLink,
  Users,
  FileText,
  Share2
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'public' | 'private'>('all');
  const [selectedBoostSurvey, setSelectedBoostSurvey] = useState<{ id: string } | null>(null);

  const fetchSurveys = useCallback(async () => {
    try {
      setLoading(true);
      const data = await SurveyService.getUserSurveys();
      setSurveys(data || []);
    } catch {
      toast.error('Failed to load surveys');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchSurveys();
  }, [fetchSurveys]);

  const handleCopyUrl = async (slug: string, id: string) => {
    try {
      const shareUrl = `${window.location.origin}/#/survey/${slug}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(id);
      toast.success('Survey link copied to clipboard');
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      toast.error('Failed to copy link');
    }
  };

  const handleDelete = async (surveyId: string, title: string) => {
    if (window.confirm(`Delete survey "${title}"? This cannot be undone.`)) {
      try {
        await SurveyService.deleteSurvey(surveyId);
        setSurveys((prev) => prev.filter((s) => s.id !== surveyId));
        toast.success(`Deleted "${title}"`);
      } catch {
        toast.error('Failed to delete survey');
      }
    }
  };

  const handleToggleVisibility = async (surveyId: string, currentPublic: boolean) => {
    try {
      await SurveyService.toggleSurveyVisibility(surveyId, !currentPublic);
      setSurveys((prev) =>
        prev.map((s) => (s.id === surveyId ? { ...s, is_public: !currentPublic } : s))
      );
      toast.success(`Survey is now ${!currentPublic ? 'Public' : 'Private'}`);
    } catch {
      toast.error('Failed to update visibility');
    }
  };

  const filteredSurveys = useMemo(() => {
    return surveys.filter((survey) => {
      const matchesSearch =
        survey.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (survey.description && survey.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesFilter =
        filterType === 'all' ||
        (filterType === 'public' && survey.is_public) ||
        (filterType === 'private' && !survey.is_public);
      return matchesSearch && matchesFilter;
    });
  }, [surveys, searchQuery, filterType]);

  const stats = useMemo(() => {
    const totalSurveys = surveys.length;
    const totalResponses = surveys.reduce((acc, curr) => acc + (curr.response_count || 0), 0);
    const publicSurveys = surveys.filter((s) => s.is_public).length;
    return { totalSurveys, totalResponses, publicSurveys };
  }, [surveys]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Surveys & Studies
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Manage your studies, track responses, and spend reciprocal boost points.
          </p>
        </div>
        <Link to="/create" className="btn-primary">
          <Plus className="w-4 h-4 mr-1.5" />
          <span>New Survey</span>
        </Link>
      </div>

      {/* Tabular Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-all duration-150 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono text-zinc-400 uppercase">Total Studies</p>
            <FileText className="w-3.5 h-3.5 text-zinc-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">
            {stats.totalSurveys}
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-all duration-150 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono text-zinc-400 uppercase">Responses Collected</p>
            <Users className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">
            {stats.totalResponses}
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-all duration-150 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono text-zinc-400 uppercase">Public Directory</p>
            <Globe className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">
            {stats.publicSurveys}
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col justify-between transition-all duration-150 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono text-zinc-400 uppercase">Points & Boosts</p>
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
          </div>
          <Link to="/points" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
            Manage Balance →
          </Link>
        </div>
      </div>

      {/* Reciprocal Balance Card */}
      <div className="mb-6">
        <PointsBalance />
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded text-xs border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
          />
        </div>

        <div className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-800 rounded p-0.5 bg-zinc-50 dark:bg-zinc-900 text-xs">
          {(['all', 'public', 'private'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterType(tab)}
              className={`px-3 py-1 rounded capitalize transition-colors ${
                filterType === tab
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Studies List (Clean editorial hairline list instead of puffy cards) */}
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-5 clean-panel animate-pulse h-20"
            />
          ))}
        </div>
      ) : filteredSurveys.length === 0 ? (
        <div className="p-12 text-center clean-panel">
          <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            {searchQuery ? 'No surveys matched your query' : 'No surveys created yet'}
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            {searchQuery ? 'Try clearing filters' : 'Launch a survey to gather community responses'}
          </p>
          {!searchQuery && (
            <Link to="/create" className="btn-primary mt-4">
              Create First Survey
            </Link>
          )}
        </div>
      ) : (
        <div className="clean-panel divide-y divide-zinc-100 dark:divide-zinc-800/80">
          {filteredSurveys.map((survey) => (
            <div
              key={survey.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20 transition-colors"
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                      survey.is_public
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {survey.is_public ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    <span>{survey.is_public ? 'PUBLIC' : 'PRIVATE'}</span>
                  </span>

                  <span className="text-[11px] font-mono text-zinc-400">
                    {new Date(survey.created_at || survey.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                  {survey.title}
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-1 mt-0.5">
                  {survey.description || 'No description provided.'}
                </p>

                <div className="flex items-center gap-4 mt-2 text-xs font-mono text-zinc-500">
                  <span>{survey.response_count || 0} responses</span>
                  <span>•</span>
                  <span>{survey.questions?.length || 0} questions</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={`/survey-analytics/${survey.id}`}
                  className="btn-secondary !px-3 !py-1.5 !text-xs"
                >
                  <BarChart2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  <span>Analytics</span>
                </Link>

                <button
                  onClick={() => setSelectedBoostSurvey({ id: survey.id })}
                  className="btn-secondary !px-3 !py-1.5 !text-xs"
                >
                  <Zap className="w-3.5 h-3.5 mr-1 text-amber-500 fill-current" />
                  <span>Boost</span>
                </button>

                <button
                  onClick={() => handleCopyUrl(survey.slug, survey.id)}
                  className="p-1.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  title="Copy share link"
                >
                  {copiedId === survey.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" />
                  )}
                </button>

                <Link
                  to={`/survey/${survey.slug}`}
                  target="_blank"
                  className="p-1.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  title="Preview"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <button
                  onClick={() => handleDelete(survey.id, survey.title)}
                  className="p-1.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-rose-600"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedBoostSurvey && (
        <BoostSurveyDialog
          surveyId={selectedBoostSurvey.id}
          onClose={() => setSelectedBoostSurvey(null)}
          onSuccess={() => {
            toast.success('Survey boost updated');
            fetchSurveys();
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
