import React, { useState, useEffect } from 'react';
import { usePoints } from '../../contexts/PointsContext';
import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const PointsBadge: React.FC = () => {
  const { points, loading, refreshPoints } = usePoints();
  const [isUpdating, setIsUpdating] = useState(false);
  const [prevPoints, setPrevPoints] = useState<number | null>(null);

  useEffect(() => {
    refreshPoints();
  }, []);

  useEffect(() => {
    if (points && prevPoints !== null && points.total_points !== prevPoints) {
      setIsUpdating(true);
      const timer = setTimeout(() => setIsUpdating(false), 800);
      return () => clearTimeout(timer);
    }
    if (points) {
      setPrevPoints(points.total_points);
    }
  }, [points]);

  if (loading || !points) {
    return null;
  }

  return (
    <Link
      to="/points"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono font-medium border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors ${
        isUpdating ? 'border-amber-500' : ''
      }`}
      title="View your reciprocal balance"
    >
      <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 fill-current" />
      <span>{points.total_points.toLocaleString()} pts</span>
    </Link>
  );
};

export default PointsBadge;
