import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SurveyService, Survey } from '../services/surveyService';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { timeTrackingService } from '../services/timeTrackingService';
import { detectDevice } from '../utils/deviceDetection';
import { useToast } from '../components/shared/ToastContainer';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Star,
  Check,
  Send,
  AlertCircle,
  Home,
  Globe,
  Zap
} from 'lucide-react';

export const SurveyResponse: React.FC = () => {
  const { slug, token } = useParams<{ slug?: string; token?: string }>();
  const { isAuthenticated, user } = useAuth();
  const { refreshUnreadCount } = useNotifications();
  const toast = useToast();

  const [survey, setSurvey] = useState<Survey | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [pointsEarned, setPointsEarned] = useState<number | null>(null);

  useEffect(() => {
    if (slug) {
      loadSurvey();
    }
  }, [slug]);

  const loadSurvey = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await SurveyService.getSurveyBySlug(slug!, token);
      setSurvey(data);
      timeTrackingService.startSurvey(slug!);
    } catch (err: any) {
      const code = err.response?.data?.error?.code;
      if (code === 'ALREADY_RESPONDED') {
        setSubmitted(true);
      } else {
        setError(err.response?.data?.error?.message || 'Failed to load survey');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId: string, val: any) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: val,
    }));
  };

  const handleNext = () => {
    if (!survey) return;
    const currentQ = survey.questions[currentIndex];
    if (currentQ?.required && (answers[currentQ.id] === undefined || answers[currentQ.id] === '')) {
      toast.warning('This question requires an answer.');
      return;
    }
    if (currentIndex < survey.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (!survey) return;
    const currentQ = survey.questions[currentIndex];
    if (currentQ?.required && (answers[currentQ.id] === undefined || answers[currentQ.id] === '')) {
      toast.warning('Please answer the required question before submitting.');
      return;
    }

    try {
      setSubmitting(true);
      const completionTime = timeTrackingService.calculateCompletionTime(slug!) || undefined;
      timeTrackingService.clearSurveyTracking(slug!);
      const deviceInfo = detectDevice();

      const responsePayload = {
        responses: answers,
        respondent_email: user?.email,
        completion_time: completionTime,
        device_info: deviceInfo,
        is_anonymous: !isAuthenticated,
        custom_link_token: token,
      };

      const result = await SurveyService.submitResponse(survey.id, responsePayload);

      setSubmitted(true);
      if (result?.points_earned) {
        setPointsEarned(result.points_earned);
        window.dispatchEvent(new Event('pointsUpdated'));
      }
      refreshUnreadCount();
    } catch (err: any) {
      toast.error(err.response?.data?.error?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="spinner mb-3" />
        <p className="text-xs font-mono text-zinc-500">Loading study...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full p-8 clean-panel text-center">
          <div className="w-10 h-10 rounded border border-rose-200 dark:border-rose-800 text-rose-600 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">Survey Unavailable</h2>
          <p className="text-xs text-zinc-500 mb-5 leading-relaxed">{error}</p>
          <Link to="/surveys" className="btn-primary">
            <span>Explore Active Studies</span>
          </Link>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 animate-fade-in">
        <div className="max-w-md w-full p-8 clean-panel text-center">
          <div className="w-12 h-12 rounded border border-emerald-200 dark:border-emerald-800 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-6 h-6" />
          </div>

          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">
            Response Verified & Submitted
          </h2>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
            Your answers have been recorded for the study creator.
          </p>

          {pointsEarned && pointsEarned > 0 && (
            <div className="my-5 p-3 rounded border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 inline-flex items-center gap-2 font-mono text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 fill-current text-amber-600" />
              <span>+{pointsEarned} credits added to your balance</span>
            </div>
          )}

          <div className="mt-6 flex gap-3 justify-center">
            <Link to="/surveys" className="btn-primary !text-xs">
              <Globe className="w-3.5 h-3.5 mr-1.5" />
              <span>Take Another Survey</span>
            </Link>
            <Link to="/" className="btn-secondary !text-xs">
              <Home className="w-3.5 h-3.5 mr-1.5" />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!survey || survey.questions.length === 0) {
    return null;
  }

  const currentQ = survey.questions[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / survey.questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 w-full animate-fade-in flex flex-col min-h-[80vh] justify-between">
      <div>
        {/* Progress header */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-1.5">
            <span>
              Question {currentIndex + 1} of {survey.questions.length}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded overflow-hidden">
            <div
              className="bg-emerald-600 h-full transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <h1 className="text-lg font-bold text-zinc-900 dark:text-white">{survey.title}</h1>
          {survey.description && (
            <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
              {survey.description}
            </p>
          )}
        </div>

        {/* Current Question */}
        <div className="clean-panel p-6">
          <div className="mb-5">
            <div className="flex items-start gap-2">
              <span className="font-mono text-xs font-bold text-zinc-400 mt-0.5">
                Q{currentIndex + 1}.
              </span>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white leading-snug">
                {currentQ.question}
                {currentQ.required && <span className="text-rose-600 ml-1 font-bold">*</span>}
              </h2>
            </div>
          </div>

          {/* Question Input rendering */}
          <div className="space-y-3">
            {currentQ.type === 'text' && (
              <input
                type="text"
                autoFocus
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                placeholder="Type your answer..."
                className="w-full px-3 py-2 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
            )}

            {currentQ.type === 'textarea' && (
              <textarea
                rows={4}
                autoFocus
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                placeholder="Write your response..."
                className="w-full px-3 py-2 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
            )}

            {currentQ.type === 'email' && (
              <input
                type="email"
                autoFocus
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3 py-2 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
            )}

            {currentQ.type === 'number' && (
              <input
                type="number"
                autoFocus
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                placeholder="Numeric value..."
                className="w-full px-3 py-2 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
            )}

            {currentQ.type === 'date' && (
              <input
                type="date"
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                className="w-full px-3 py-2 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
            )}

            {currentQ.type === 'rating' && (
              <div className="flex gap-2 justify-center py-3">
                {[1, 2, 3, 4, 5].map((val) => {
                  const selected = answers[currentQ.id] === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleAnswerChange(currentQ.id, val)}
                      className={`w-11 h-11 rounded border flex flex-col items-center justify-center font-mono text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 bg-white dark:bg-zinc-900'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 mb-0.5 ${selected ? 'fill-current' : ''}`} />
                      <span>{val}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.type === 'multiple_choice' && (
              <div className="space-y-2">
                {(currentQ.options || []).map((opt, oIdx) => {
                  const selected = answers[currentQ.id] === opt;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleAnswerChange(currentQ.id, opt)}
                      className={`w-full p-3 rounded border text-left text-xs font-medium transition-colors flex items-center justify-between ${
                        selected
                          ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 text-zinc-900 dark:text-white font-semibold'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
                      }`}
                    >
                      <span>{opt}</span>
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          selected
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-zinc-300 dark:border-zinc-700'
                        }`}
                      >
                        {selected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.type === 'checkbox' && (
              <div className="space-y-2">
                {(currentQ.options || []).map((opt, oIdx) => {
                  const currentSelected: string[] = answers[currentQ.id] || [];
                  const isChecked = currentSelected.includes(opt);
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => {
                        const updated = isChecked
                          ? currentSelected.filter((item) => item !== opt)
                          : [...currentSelected, opt];
                        handleAnswerChange(currentQ.id, updated);
                      }}
                      className={`w-full p-3 rounded border text-left text-xs font-medium transition-colors flex items-center justify-between ${
                        isChecked
                          ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 text-zinc-900 dark:text-white font-semibold'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
                      }`}
                    >
                      <span>{opt}</span>
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          isChecked
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-zinc-300 dark:border-zinc-700'
                        }`}
                      >
                        {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-6 border-t border-zinc-200 dark:border-zinc-800 mt-8">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="btn-secondary !text-xs !py-1.5 disabled:opacity-20"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1" />
          <span>Previous</span>
        </button>

        {currentIndex < survey.questions.length - 1 ? (
          <button
            onClick={handleNext}
            className="btn-primary !text-xs !py-1.5"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="btn-primary !text-xs !py-1.5"
          >
            <Send className="w-3.5 h-3.5 mr-1" />
            <span>{submitting ? 'Submitting...' : 'Submit Answers'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SurveyResponse;
