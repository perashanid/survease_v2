import React, { useState, useEffect } from 'react';
import { boostSurvey, unboostSurvey, getUserPoints } from '../../services/api';
import { Zap, X, AlertCircle, Sparkles, Check } from 'lucide-react';

interface BoostSurveyDialogProps {
  surveyId: string;
  currentBoost?: {
    bonusPoints: number;
    expiresAt?: Date;
  };
  onClose: () => void;
  onSuccess: () => void;
}

export const BoostSurveyDialog: React.FC<BoostSurveyDialogProps> = ({
  surveyId,
  currentBoost,
  onClose,
  onSuccess,
}) => {
  const [bonusPoints, setBonusPoints] = useState(currentBoost?.bonusPoints || 10);
  const [durationDays, setDurationDays] = useState(7);
  const [userPoints, setUserPoints] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadUserPoints();
  }, []);

  const loadUserPoints = async () => {
    try {
      const data = await getUserPoints();
      setUserPoints(data.points?.total_points || data.balance || 0);
    } catch (err) {
      console.error('Failed to load user points:', err);
    }
  };

  const totalCost = bonusPoints * durationDays;
  const canAfford = userPoints !== null && userPoints >= totalCost;

  const handleBoost = async () => {
    if (!canAfford) {
      setError('Insufficient points to activate this boost.');
      return;
    }
    try {
      setLoading(true);
      setError('');
      await boostSurvey(surveyId, bonusPoints, durationDays);
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to boost survey');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveBoost = async () => {
    try {
      setRemoving(true);
      setError('');
      await unboostSurvey(surveyId);
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to remove boost');
    } finally {
      setRemoving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {currentBoost ? 'Manage Survey Boost' : 'Boost Survey Velocity'}
            </h3>
            <p className="text-xs text-slate-500">Reward participants to gain fast, quality responses</p>
          </div>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 mb-5">
          <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
            <span>Your Available Balance</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {userPoints !== null ? `${userPoints.toLocaleString()} pts` : 'Loading...'}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <span>Required for Selected Boost</span>
            <span>{totalCost.toLocaleString()} pts</span>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Reward Per Respondent
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 20, 50].map((pts) => (
                <button
                  key={pts}
                  type="button"
                  onClick={() => setBonusPoints(pts)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    bonusPoints === pts
                      ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  +{pts} pts
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Boost Duration
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[3, 7, 14].map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => setDurationDays(days)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    durationDays === days
                      ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  {days} Days
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {currentBoost && (
            <button
              onClick={handleRemoveBoost}
              disabled={removing}
              className="px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
            >
              {removing ? 'Removing...' : 'Cancel Boost'}
            </button>
          )}
          <button
            onClick={handleBoost}
            disabled={loading || !canAfford}
            className="flex-1 btn-primary py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-glow"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>{loading ? 'Activating...' : `Activate (${totalCost} pts)`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BoostSurveyDialog;
