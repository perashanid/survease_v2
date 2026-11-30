import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { adminService, AdminSurvey, AdminStats } from '../services/adminService';
import { useToast } from '../components/shared/ToastContainer';
import ReciprocalAdminPanel from '../components/admin/ReciprocalAdminPanel';
import {
  Shield,
  Users,
  FileText,
  BarChart3,
  Search,
  Star,
  Globe,
  Lock,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Zap,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [surveys, setSurveys] = useState<AdminSurvey[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'surveys' | 'reciprocal'>('overview');

  useEffect(() => {
    if (!user?.isAdmin) {
      toast.error('Access denied. Administrator privileges required.');
      navigate('/');
      return;
    }
    loadData();
  }, [user, page, search, filter, activeTab]);

  const loadData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'overview') {
        const statsData = await adminService.getStats();
        setStats(statsData.data);
      } else if (activeTab === 'surveys') {
        const surveysData = await adminService.getSurveys(page, 20, search, filter);
        setSurveys(surveysData.data.surveys || []);
        setTotalPages(surveysData.data.pagination?.pages || 1);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFeatured = async (surveyId: string, currentStatus: boolean) => {
    try {
      await adminService.toggleFeatured(surveyId, !currentStatus);
      toast.success(`Survey ${!currentStatus ? 'featured' : 'unfeatured'} successfully`);
      loadData();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update featured state');
    }
  };

  const handleToggleVisibility = async (surveyId: string, field: 'public' | 'active', currentStatus: boolean) => {
    try {
      if (field === 'public') {
        await adminService.updateVisibility(surveyId, !currentStatus, undefined);
      } else {
        await adminService.updateVisibility(surveyId, undefined, !currentStatus);
      }
      toast.success('Survey status updated');
      loadData();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update visibility');
    }
  };

  const handleDelete = async (surveyId: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"? This permanently removes all data.`)) {
      try {
        await adminService.deleteSurvey(surveyId);
        toast.success('Survey deleted');
        loadData();
      } catch (err: any) {
        toast.error(err.message || 'Failed to delete survey');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 gap-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Administration Portal
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            System moderation, survey management, and platform analytics.
          </p>
        </div>

        {/* Tab selection */}
        <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          {(['overview', 'surveys', 'reciprocal'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg capitalize ${
                activeTab === tab
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="my-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>Total Registered Users</span>
                <Users className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">
                {stats?.overview?.totalUsers?.toLocaleString() || 0}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>Total Created Surveys</span>
                <FileText className="w-4 h-4 text-teal-500" />
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">
                {stats?.overview?.totalSurveys?.toLocaleString() || 0}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>Total Responses</span>
                <BarChart3 className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">
                {stats?.overview?.totalResponses?.toLocaleString() || 0}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>Featured Surveys</span>
                <Zap className="w-4 h-4 text-amber-500 fill-current" />
              </div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">
                {stats?.overview?.featuredSurveys?.toLocaleString() || 0}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'surveys' && (
        <div className="my-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search surveys by title or creator..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value="all">All Surveys</option>
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="featured">Featured Only</option>
              </select>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="px-6 py-3.5">Survey Title</th>
                    <th className="px-6 py-3.5">Creator</th>
                    <th className="px-6 py-3.5">Responses</th>
                    <th className="px-6 py-3.5">Visibility</th>
                    <th className="px-6 py-3.5">Featured</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {surveys.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">
                        {s.title}
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {s.author?.name || s.author?.email || 'Unknown'}
                      </td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-300 font-bold">
                        {s.response_count || 0}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleVisibility(s.id, 'public', s.is_public)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                            s.is_public
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {s.is_public ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                          <span>{s.is_public ? 'Public' : 'Private'}</span>
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleFeatured(s.id, !!s.is_featured)}
                          className={`p-1.5 rounded-lg ${
                            s.is_featured
                              ? 'text-amber-500 bg-amber-500/10'
                              : 'text-slate-300 hover:text-amber-500'
                          }`}
                          title="Toggle Featured"
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDelete(s.id, s.title)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                          title="Delete Survey"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reciprocal' && (
        <div className="my-8">
          <ReciprocalAdminPanel />
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
