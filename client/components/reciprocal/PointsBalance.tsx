import React, { useEffect } from 'react';
import { usePoints } from '../../contexts/PointsContext';
import { Zap, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PointsBalanceProps {
  compact?: boolean;
}

export const PointsBalance: React.FC<PointsBalanceProps> = ({ compact = false }) => {
  const { points, loading, error, refreshPoints } = usePoints();

  useEffect(() => {
    refreshPoints();
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse bg-zinc-100 dark:bg-zinc-800 rounded h-10 w-32" />
    );
  }

  if (error || !points) {
    return null;
  }

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-medium">
        <Zap className="w-3.5 h-3.5 fill-current text-amber-500" />
        <span>{points.total_points.toLocaleString()} pts</span>
      </div>
    );
  }

  return (
    <div className="clean-panel p-6">
      <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800/80 mb-5">
        <div>
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
            Account Balance
          </h3>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white mt-0.5">
            Reciprocal Response Credits
          </p>
        </div>
        <Link
          to="/points"
          className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 hover:underline"
        >
          <span>Ledger Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
          <p className="text-[11px] font-mono text-zinc-500 uppercase">Available</p>
          <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">
            {points.total_points.toLocaleString()}
          </p>
        </div>
        <div className="p-4 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
          <p className="text-[11px] font-mono text-zinc-500 uppercase">Earned</p>
          <p className="text-2xl font-bold font-mono text-zinc-900 dark:text-white mt-1">
            {(points.lifetime_points || points.total_points).toLocaleString()}
          </p>
        </div>
        <div className="p-4 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
          <p className="text-[11px] font-mono text-zinc-500 uppercase">Spent</p>
          <p className="text-2xl font-bold font-mono text-zinc-500 mt-1">
            {(points.points_spent || 0).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PointsBalance;
