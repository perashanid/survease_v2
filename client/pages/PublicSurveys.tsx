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
  Filter,
  Clock,
  Compass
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
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Academic', 'Technology', 'Healthcare', 'Social Science', 'Product'];

  useEffect(() => {
    fetchSurveys();
  }, [page]);

  const fetchSurveys = async () => {
    try {
      setLoading(true);
      const data = await SurveyService.getPublicSurveys(page, 9);
      setSurveys((data.surveys as unknown as PublicSurvey[]) || []);
      setTotalPages(data.pagination?.pages || 1);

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
    const matchesSearch =
      s.title.toLowerCase().includes(term) ||
      (s.description && s.description.toLowerCase().includes(term)) ||
      (s.tags && s.tags.some((t) => t.toLowerCase().includes(term)));

    if (selectedCategory === 'All') return matchesSearch;
    const matchesCat = s.tags?.some((t) => t.toLowerCase() === selectedCategory.toLowerCase()) ||
      s.title.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full animate-fade-in">
      {/* Page Title & Search Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Explore Community Surveys
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Answer surveys created by fellow researchers, educators, and makers to earn points and boost your own visibility.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by topic, tag, keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg text-xs border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600 shadow-sm"
            />
          </div>
          <Link
            to="/surveys/boosted"
            className="btn-secondary px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 shrink-0"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
            <span>Boosted Queue</span>
          </Link>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 my-6 overflow-x-auto pb-1 text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${selectedCategory === cat
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm font-semibold'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Strip */}
      {featuredSurveys.length > 0 && !searchTerm && selectedCategory === 'All' && (
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">
              Featured Studies This Week
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredSurveys.map((survey) => (
              <div
                key={survey.id}
                className="clean-panel p-6 border-emerald-500/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-mono">
                      Featured
                    </span>
                    <span className="text-xs text-zinc-400 font-mono">
                      {survey.response_count || 0} responses
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-1 mb-1">
                    {survey.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {survey.description || 'Participate and share your valuable thoughts.'}
                  </p>
                </div>
                <Link
                  to={`/survey/${survey.slug}`}
                  className="mt-5 btn-primary py-1.5 px-3.5 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>Answer Now (+10 pts)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Surveys Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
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
      ) : filteredSurveys.length === 0 ? (
        <div className="text-center py-16 clean-panel my-6">
          <FileQuestion className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">No matching surveys</h3>
          <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
            We couldn't find any public surveys matching "{searchTerm}". Try a different keyword or category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
          {filteredSurveys.map((survey) => (
            <div
              key={survey.id}
              className="interactive-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs text-zinc-400 flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(survey.created_at).toLocaleDateString()}</span>
                  </span>
                  {survey.boost && survey.boost.bonusPoints > 0 ? (
                    <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 font-mono">
                      <Zap className="w-3 h-3 fill-current" />
                      <span>+{survey.boost.bonusPoints} pts</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
                      +10 pts
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-zinc-900 dark:text-white line-clamp-1 mb-1">
                  {survey.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {survey.description || 'Contribute to this community study to earn reciprocal credits.'}
                </p>

                {survey.tags && survey.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {survey.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-500">
                  {survey.response_count || 0} answered
                </span>
                <Link
                  to={`/survey/${survey.slug}`}
                  className="btn-primary py-1.5 px-3.5 text-xs font-semibold flex items-center gap-1"
                >
                  <span>Participate</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-zinc-500 px-3">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default PublicSurveys;
