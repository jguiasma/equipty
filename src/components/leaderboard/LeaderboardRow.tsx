import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LeaderboardEntry } from '@/types';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface LeaderboardRowProps {
  entry: LeaderboardEntry;
  index: number;
}

export const LeaderboardRow = ({ entry, index }: LeaderboardRowProps) => {
  const rankChange = entry.previousRank ? entry.previousRank - entry.rank : 0;
  
  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'rank-badge rank-1';
    if (rank === 2) return 'rank-badge rank-2';
    if (rank === 3) return 'rank-badge rank-3';
    return 'rank-badge bg-muted text-muted-foreground';
  };

  const getRankIcon = () => {
    if (rankChange > 0) return <TrendingUp className="h-4 w-4 text-success" aria-label="En hausse" />;
    if (rankChange < 0) return <TrendingDown className="h-4 w-4 text-destructive" aria-label="En baisse" />;
    return <Minus className="h-4 w-4 text-muted-foreground" aria-label="Stable" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      whileHover={{ scale: 1.01 }}
      className={cn(
        'glass-card rounded-xl p-4 mb-3 transition-all duration-200',
        entry.rank <= 3 && 'neon-border',
        entry.rank === 1 && 'border-accent/50'
      )}
    >
      <Link 
        to={`/teams/${entry.id}`}
        className="flex items-center gap-4"
        aria-label={`Voir les détails de l'équipe ${entry.name}, rang ${entry.rank}`}
      >
        {/* Rank */}
        <div className="flex items-center gap-2 min-w-[80px]">
          <span className={getRankBadge(entry.rank)} aria-label={`Rang ${entry.rank}`}>
            {entry.rank}
          </span>
          {getRankIcon()}
        </div>

        {/* Team Info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-2xl">
            {entry.logo || '🎮'}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-foreground truncate">
              {entry.name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {entry.slogan}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="hidden sm:flex items-center gap-6">
          {/* Points */}
          <div className="text-right min-w-[80px]">
            <p className="font-display font-bold text-xl text-accent">
              {entry.points.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">points</p>
          </div>

          {/* Level Progress */}
          <div className="min-w-[120px]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium">Niv. {entry.level}</span>
              <span className="text-xs text-muted-foreground">{Math.round(entry.progressToNextLevel)}%</span>
            </div>
            <Progress value={entry.progressToNextLevel} className="h-2" />
          </div>

          {/* Badges */}
          <div className="flex items-center gap-1 min-w-[60px]">
            {entry.badges.slice(0, 3).map((badge, i) => (
              <span 
                key={badge.id} 
                className="text-lg" 
                title={badge.name}
                aria-label={badge.name}
              >
                {badge.icon}
              </span>
            ))}
            {entry.badges.length > 3 && (
              <span className="text-xs text-muted-foreground">+{entry.badges.length - 3}</span>
            )}
          </div>
        </div>

        <ChevronRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
      </Link>
    </motion.div>
  );
};
