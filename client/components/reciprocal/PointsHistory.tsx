import React, { useState, useEffect } from 'react';
import { getPointsHistory } from '../../services/api';
import { ArrowUpRight, ArrowDownLeft, Unlock, History, Sparkles } from 'lucide-react';

interface PointsTransaction {
  _id: string;
  userId: string;
  amount: number;
  type: 'earn' | 'spend' | 'unlock';
  description: string;
  relatedSurveyId?: string;
  relatedResponseId?: string;
  createdAt: Date;
}

interface PointsHistoryProps {
  limit?: number;
}

export const PointsHistory: React.FC<PointsHistoryProps> = ({ limit = 20 }) => {
  const [transactions, setTransactions] = useState<PointsTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, [limit]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const history = await getPointsHistory(limit);
      setTransactions(history || []);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load points history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse h-16"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs">
        {error}
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <History className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">No transaction activity yet</h4>
        <p className="text-xs text-slate-500 mt-1">Complete surveys to earn your first community points!</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <History className="w-4 h-4 text-emerald-500" />
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Activity</h3>
      </div>

      <div className="space-y-3">
        {transactions.map((tx) => {
          const isPositive = tx.type === 'earn';
          return (
            <div
              key={tx._id}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isPositive
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {tx.type === 'earn' && <ArrowDownLeft className="w-4 h-4" />}
                  {tx.type === 'spend' && <ArrowUpRight className="w-4 h-4" />}
                  {tx.type === 'unlock' && <Unlock className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {tx.description || (isPositive ? 'Earned Points' : 'Spent Points')}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {new Date(tx.createdAt).toLocaleDateString()} at{' '}
                    {new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>

              <div
                className={`text-sm font-black shrink-0 ${
                  isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {isPositive ? `+${tx.amount}` : `-${Math.abs(tx.amount)}`} pts
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PointsHistory;
