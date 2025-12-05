import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Trophy, Star, ChevronRight } from 'lucide-react';
import { Team } from '@/types';
import { Progress } from '@/components/ui/progress';
import { calculateProgressToNextLevel } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface TeamCardProps {
  team: Team;
  rank?: number;
}

export const TeamCard = ({ team, rank }: TeamCardProps) => {
  const progress = calculateProgressToNextLevel(team.points);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={`/teams/${team.id}`}
        className={cn(
          'block glass-card rounded-2xl p-6 transition-all duration-300',
          'hover:shadow-lg hover:border-primary/30',
          rank && rank <= 3 && 'neon-border'
        )}
        aria-label={`Voir l'équipe ${team.name}`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-3xl">
              {team.logo || '🎮'}
            </div>
            <div>
              <h3 className="font-display font-bold text-xl">{team.name}</h3>
              <p className="text-sm text-muted-foreground">{team.slogan}</p>
            </div>
          </div>
          {rank && (
            <span className={cn(
              'rank-badge',
              rank === 1 && 'rank-1',
              rank === 2 && 'rank-2',
              rank === 3 && 'rank-3',
              rank > 3 && 'bg-muted text-muted-foreground'
            )}>
              {rank}
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 rounded-xl bg-muted/50">
            <Trophy className="h-5 w-5 mx-auto mb-1 text-accent" aria-hidden="true" />
            <p className="font-display font-bold text-lg text-accent">{team.points.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Points</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-muted/50">
            <Star className="h-5 w-5 mx-auto mb-1 text-primary" aria-hidden="true" />
            <p className="font-display font-bold text-lg">{team.level}</p>
            <p className="text-xs text-muted-foreground">Niveau</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-muted/50">
            <Users className="h-5 w-5 mx-auto mb-1 text-secondary" aria-hidden="true" />
            <p className="font-display font-bold text-lg">{team.members.length}</p>
            <p className="text-xs text-muted-foreground">Membres</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Progression niveau {team.level + 1}</span>
            <span className="text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {team.badges.slice(0, 5).map((badge) => (
              <span 
                key={badge.id} 
                className="text-lg p-1 rounded-lg bg-muted/50" 
                title={badge.name}
              >
                {badge.icon}
              </span>
            ))}
            {team.badges.length > 5 && (
              <span className="text-sm text-muted-foreground self-center">+{team.badges.length - 5}</span>
            )}
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
        </div>
      </Link>
    </motion.div>
  );
};
