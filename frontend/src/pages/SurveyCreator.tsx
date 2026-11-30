import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePoints } from '../contexts/PointsContext';
import { useToast } from '../components/shared/ToastContainer';
import { SurveyService, Question as ServiceQuestion } from '../services/surveyService';
import { SUGGESTED_SURVEY_TAGS } from '../constants/surveyTags';
import {
  Plus,
  Trash2,
  Copy,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  Save,
  Tag,
  Star,
  CheckSquare,
  CircleDot,
  Type,
  AlignLeft,
  Calendar,
  Hash,
  Mail,
  Settings
} from 'lucide-react';

export interface QuestionItem {
  id: string;
  type: ServiceQuestion['type'];
  question: string;
  required: boolean;
  options?: string[];
  min_rating?: number;
  max_rating?: number;
}

const QUESTION_TYPE_OPTIONS: { type: ServiceQuestion['type']; label: string; icon: React.ReactNode }[] = [
  { type: 'text', label: 'Short Text', icon: <Type className="w-4 h-4" /> },
  { type: 'textarea', label: 'Paragraph', icon: <AlignLeft className="w-4 h-4" /> },
  { type: 'multiple_choice', label: 'Single Choice', icon: <CircleDot className="w-4 h-4" /> },
  { type: 'checkbox', label: 'Multi Choice', icon: <CheckSquare className="w-4 h-4" /> },
  { type: 'rating', label: '1-5 Rating', icon: <Star className="w-4 h-4" /> },
  { type: 'date', label: 'Date', icon: <Calendar className="w-4 h-4" /> },
  { type: 'number', label: 'Number', icon: <Hash className="w-4 h-4" /> },
  { type: 'email', label: 'Email', icon: <Mail className="w-4 h-4" /> },
];

export const SurveyCreator: React.FC = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const { refreshPoints } = usePoints();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [newTagInput, setNewTagInput] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [allowAnonymous, setAllowAnonymous] = useState(true);
  const [oneResponsePerUser, setOneResponsePerUser] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  const [questions, setQuestions] = useState<QuestionItem[]>([
    {
      id: `q_${Date.now()}_1`,
      type: 'text',
      question: 'What is your primary feedback or takeaway?',
      required: true,
    },
    {
      id: `q_${Date.now()}_2`,
      type: 'rating',
      question: 'How satisfied are you overall?',
      required: true,
      min_rating: 1,
      max_rating: 5,
    },
  ]);

  const addQuestion = (type: ServiceQuestion['type']) => {
    const newQ: QuestionItem = {
      id: `q_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type,
      question: '',
      required: false,
      options: ['multiple_choice', 'checkbox', 'dropdown'].includes(type)
        ? ['Option 1', 'Option 2']
        : undefined,
      min_rating: type === 'rating' ? 1 : undefined,
      max_rating: type === 'rating' ? 5 : undefined,
    };
    setQuestions([...questions, newQ]);
  };

  const updateQuestion = (index: number, updates: Partial<QuestionItem>) => {
    setQuestions((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], ...updates };
      return next;
    });
  };

  const deleteQuestion = (index: number) => {
    if (questions.length <= 1) {
      toast.warning('A survey must have at least one question.');
      return;
    }
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  const duplicateQuestion = (index: number) => {
    const q = questions[index];
    const copy: QuestionItem = {
      ...q,
      id: `q_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      question: `${q.question} (Copy)`,
    };
    const next = [...questions];
    next.splice(index + 1, 0, copy);
    setQuestions(next);
  };

  const moveQuestion = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= questions.length) return;
    const next = [...questions];
    const temp = next[index];
    next[index] = next[targetIdx];
    next[targetIdx] = temp;
    setQuestions(next);
  };

  const addOption = (qIndex: number) => {
    const q = questions[qIndex];
    const currentOptions = q.options || [];
    updateQuestion(qIndex, {
      options: [...currentOptions, `Option ${currentOptions.length + 1}`],
    });
  };

  const updateOption = (qIndex: number, optIndex: number, val: string) => {
    const q = questions[qIndex];
    const opts = [...(q.options || [])];
    opts[optIndex] = val;
    updateQuestion(qIndex, { options: opts });
  };

  const removeOption = (qIndex: number, optIndex: number) => {
    const q = questions[qIndex];
    const opts = (q.options || []).filter((_, i) => i !== optIndex);
    updateQuestion(qIndex, { options: opts });
  };

  const handleAddTag = (tagToAdd: string) => {
    const clean = tagToAdd.trim().replace(/^#/, '');
    if (clean && !tags.includes(clean)) {
      setTags([...tags, clean]);
      setNewTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSaveSurvey = async () => {
    if (!title.trim()) {
      toast.error('Please enter a survey title');
      return;
    }

    const hasEmptyQuestions = questions.some((q) => !q.question.trim());
    if (hasEmptyQuestions) {
      toast.error('All questions require a title');
      return;
    }

    try {
      setSaving(true);
      const payload = {
        title,
        description,
        is_public: isPublic,
        tags,
        questions: questions.map((q) => ({
          id: q.id,
          type: q.type,
          question: q.question,
          required: q.required,
          options: q.options,
          min_rating: q.min_rating,
          max_rating: q.max_rating,
        })),
        settings: {
          is_public: isPublic,
          allow_anonymous: allowAnonymous,
          collect_email: false,
          one_response_per_user: oneResponsePerUser,
          show_results: showResults,
        },
      };

      await SurveyService.createSurvey(payload as any);
      toast.success('Survey published');
      refreshPoints();
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.error?.message || 'Failed to create survey');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full animate-fade-in">
      {/* Top Bar with actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-zinc-200 dark:border-zinc-800 gap-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Study Authoring
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mt-0.5">
            {title || 'Untitled Survey'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="btn-secondary !text-xs !py-1.5"
          >
            {showPreview ? <EyeOff className="w-3.5 h-3.5 mr-1" /> : <Eye className="w-3.5 h-3.5 mr-1 text-zinc-500" />}
            <span>{showPreview ? 'Exit Preview' : 'Preview'}</span>
          </button>

          <button
            onClick={handleSaveSurvey}
            disabled={saving}
            className="btn-primary !text-xs !py-1.5"
          >
            <Save className="w-3.5 h-3.5 mr-1.5" />
            <span>{saving ? 'Publishing...' : 'Publish Study'}</span>
          </button>
        </div>
      </div>

      {showPreview ? (
        /* Live Preview */
        <div className="my-8 max-w-2xl mx-auto clean-panel p-8">
          <div className="mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 uppercase">
              Respondent View
            </span>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mt-2">
              {title || 'Untitled Survey'}
            </h2>
            {description && (
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                {description}
              </p>
            )}
          </div>

          <div className="space-y-6">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                className="p-5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono font-bold text-zinc-400">
                    Q{idx + 1}.
                  </span>
                  <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {q.question || 'Untitled Question'}
                  </span>
                  {q.required && <span className="text-rose-600 text-xs">*</span>}
                </div>

                {q.type === 'text' && (
                  <input
                    disabled
                    placeholder="Short answer..."
                    className="w-full px-3 py-2 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-zinc-400"
                  />
                )}

                {q.type === 'textarea' && (
                  <textarea
                    disabled
                    rows={2}
                    placeholder="Paragraph answer..."
                    className="w-full px-3 py-2 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-zinc-400"
                  />
                )}

                {q.type === 'rating' && (
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <div
                        key={val}
                        className="w-9 h-9 rounded border border-zinc-200 dark:border-zinc-800 flex items-center justify-center font-mono text-xs text-zinc-600 bg-white dark:bg-zinc-900"
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                )}

                {['multiple_choice', 'checkbox'].includes(q.type) && (
                  <div className="space-y-1.5">
                    {(q.options || []).map((opt, oIdx) => (
                      <div
                        key={oIdx}
                        className="flex items-center gap-2 p-2 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs text-zinc-700 dark:text-zinc-300"
                      >
                        <div
                          className={`w-3.5 h-3.5 border border-zinc-300 dark:border-zinc-700 ${
                            q.type === 'multiple_choice' ? 'rounded-full' : 'rounded'
                          }`}
                        />
                        <span>{opt || `Option ${oIdx + 1}`}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Builder Canvas */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-start">
          {/* Main Question Flow (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            {/* Survey Metadata */}
            <div className="clean-panel p-6 space-y-4">
              <div>
                <label htmlFor="survey-title" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Survey Title *
                </label>
                <input
                  id="survey-title"
                  type="text"
                  placeholder="e.g. Cognitive Ergonomics in Asynchronous Teams"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-semibold rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="survey-desc" className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Research Description & Participant Criteria
                </label>
                <textarea
                  id="survey-desc"
                  rows={2}
                  placeholder="State the purpose of this study and expected time to complete..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
                />
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              {questions.map((q, idx) => (
                <div
                  key={q.id}
                  className="clean-panel p-5 relative"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-zinc-400">
                        Q{idx + 1}
                      </span>
                      <span className="text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400 uppercase">
                        {QUESTION_TYPE_OPTIONS.find((t) => t.type === q.type)?.label || q.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => moveQuestion(idx, 'up')}
                        disabled={idx === 0}
                        className="p-1 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 disabled:opacity-20"
                        title="Move Up"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => moveQuestion(idx, 'down')}
                        disabled={idx === questions.length - 1}
                        className="p-1 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 disabled:opacity-20"
                        title="Move Down"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => duplicateQuestion(idx)}
                        className="p-1 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                        title="Duplicate"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteQuestion(idx)}
                        className="p-1 rounded text-zinc-400 hover:text-rose-600"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Question Prompt */}
                  <div className="pt-3 space-y-3">
                    <input
                      type="text"
                      placeholder="Question prompt..."
                      value={q.question}
                      onChange={(e) => updateQuestion(idx, { question: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-medium rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
                    />

                    {/* Options Editor */}
                    {['multiple_choice', 'checkbox', 'dropdown'].includes(q.type) && (
                      <div className="space-y-1.5 pt-1">
                        {(q.options || []).map((opt, oIdx) => (
                          <div key={oIdx} className="flex items-center gap-2">
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => updateOption(idx, oIdx, e.target.value)}
                              placeholder={`Option ${oIdx + 1}`}
                              className="flex-1 px-2.5 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200"
                            />
                            <button
                              onClick={() => removeOption(idx, oIdx)}
                              className="p-1 text-zinc-400 hover:text-rose-600"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addOption(idx)}
                          className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 mt-1"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add Option</span>
                        </button>
                      </div>
                    )}

                    <div className="pt-1 flex items-center justify-between text-xs">
                      <label className="flex items-center gap-2 cursor-pointer text-zinc-600 dark:text-zinc-400">
                        <input
                          type="checkbox"
                          checked={q.required}
                          onChange={(e) => updateQuestion(idx, { required: e.target.checked })}
                          className="rounded text-emerald-600 focus:ring-emerald-500"
                        />
                        <span>Required response</span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Question Type Palette */}
            <div className="p-4 clean-panel border-dashed">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3 font-semibold">
                + Add Question Type
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {QUESTION_TYPE_OPTIONS.map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => addQuestion(item.type)}
                    className="p-2.5 rounded border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 text-xs font-medium flex items-center gap-2 text-zinc-700 dark:text-zinc-300 transition-colors bg-white dark:bg-zinc-900"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Settings & Tags (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="clean-panel p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <Settings className="w-4 h-4 text-zinc-500" />
                <h3 className="text-xs font-mono uppercase font-bold text-zinc-900 dark:text-white">
                  Study Rules
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block">
                      Public Directory
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      Show in community exchange
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block">
                      Allow Anonymous
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      Unauthenticated submissions
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={allowAnonymous}
                    onChange={(e) => setAllowAnonymous(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block">
                      Limit 1 Response
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      Unique IP hash restriction
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={oneResponsePerUser}
                    onChange={(e) => setOneResponsePerUser(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                </label>
              </div>
            </div>

            {/* Tags Card */}
            <div className="clean-panel p-5 space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                <Tag className="w-4 h-4 text-zinc-500" />
                <h3 className="text-xs font-mono uppercase font-bold text-zinc-900 dark:text-white">
                  Domain Tags
                </h3>
              </div>

              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="e.g. Psychology"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag(newTagInput))}
                  className="flex-1 px-2.5 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => handleAddTag(newTagInput)}
                  className="btn-secondary !text-xs !py-1 !px-2.5"
                >
                  Add
                </button>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      #{t}
                      <button onClick={() => handleRemoveTag(t)} className="hover:text-rose-600">
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-1">
                <p className="text-[11px] text-zinc-400 mb-1.5">Suggested:</p>
                <div className="flex flex-wrap gap-1">
                  {(SUGGESTED_SURVEY_TAGS || ['Education', 'Tech', 'Health', 'Design']).slice(0, 5).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleAddTag(t)}
                      className="px-1.5 py-0.5 rounded text-[10px] font-mono border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400"
                    >
                      +{t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SurveyCreator;
