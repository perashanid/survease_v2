import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SurveyService } from '../services/surveyService';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/shared/ToastContainer';
import {
  Search,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  User,
  Calendar,
  ArrowRight,
  Copy,
  Zap,
  HelpCircle,
  FileQuestion,
  Filter
} from 'lucide-react';

interface PublicSurvey {
  id: string;
  title: string;
  description?: string;
  slug: string;
  tags?: string[];
  created_at: string;
  response_count: number;
  author?: {
    name: string;
  };
  boost?: {
    bonusPoints: number;
  };
}

export const PublicSurveys: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const toast = useToast();
  const [surveys, setSurveys] = useState<PublicSurvey[]>([]);
  const [featuredSurveys, setFeaturedSurveys] = useState<PublicSurvey[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSurveys();
  }, [page]);

  const fetchSurveys = async () => {
    try {
      setLoading(true);
      const data = await SurveyService.getPublicSurveys(page, 9);
      setSurveys((data.surveys as unknown as PublicSurvey[]) || []);
      setTotalPages(data.pagination?.pages || 1);
      
      // Also get featured if on page 1
      if (page === 1) {
        try {
          const featured = await SurveyService.getFeaturedSurveys(3);
          setFeaturedSurveys((featured.surveys as unknown as PublicSurvey[]) || []);
        } catch {
          // Non-critical
        }
      }
    } catch (err: any) {
      console.error('Error fetching public surveys:', err);
      toast.error('Failed to load surveys');
    } finally {
      setLoading(false);
    }
  };

  const filteredSurveys = surveys.filter((s) => {
    const term = searchTerm.toLowerCase();
    return (
      s.title.toLowerCase().includes(term) ||
      (s.description && s.description.toLowerCase().includes(term)) ||
      (s.tags && s.tags.some((t) => t.toLowerCase().includes(term)))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      {/* Page Title & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Explore Community Surveys
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Answer surveys created by fellow researchers, educators, and makers to earn points and boost your own visibility.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by keyword, topic, or tag..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>
          <Link
            to="/surveys/boosted"
            className="btn-secondary px-4 py-2.5 text-xs font-semibold flex items-center gap-1.5 shrink-0"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
            <span>Boosted</span>
          </Link>
        </div>
      </div>

      {/* Featured Strip */}
      {featuredSurveys.length > 0 && !searchTerm && (
        <div className="my-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Featured This Week
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredSurveys.map((survey) => (
              <div
                key={survey.id}
                className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Featured</span>
                    <span className="text-xs text-slate-500 font-medium">
                      {survey.response_count || 0} responses
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1 mb-1">
                    {survey.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {survey.description || 'Participate and share your valuable thoughts.'}
                  </p>
                </div>
                <Link
                  to={`/survey/${survey.slug}`}
                  className="mt-4 btn-primary py-2 px-4 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>Answer Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Surveys Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse space-y-4"
            >
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
              <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
              <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-xl mt-6" />
            </div>
          ))}
        </div>
      ) : filteredSurveys.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl my-8">
          <FileQuestion className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No matching surveys</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            We couldn't find any public surveys matching "{searchTerm}". Try a different keyword!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          {filteredSurveys.map((survey) => (
            <div
              key={survey.id}
              className="flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-card-hover transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(survey.created_at).toLocaleDateString()}</span>
                  </span>
                  {survey.boost && survey.boost.bonusPoints > 0 && (
                    <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <Zap className="w-3 h-3 fill-current" />
                      <span>+{survey.boost.bonusPoints} pts</span>
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 mb-1">
                  {survey.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 min-h-[32px] mb-4">
                  {survey.description || 'Take a moment to provide your feedback on this topic.'}
                </p>

                {survey.tags && survey.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {survey.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  {survey.response_count || 0} filled
                </span>
                <Link
                  to={`/survey/${survey.slug}`}
                  className="btn-primary py-2 px-4 text-xs font-semibold flex items-center gap-1.5"
                >
                  <span>Take Survey</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn-secondary px-3 py-2 text-xs font-semibold flex items-center gap-1 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="btn-secondary px-3 py-2 text-xs font-semibold flex items-center gap-1 disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default PublicSurveys;
