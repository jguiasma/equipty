import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { LeaderboardRow } from './LeaderboardRow';
import { LeaderboardEntry } from '@/types';
import { calculateProgressToNextLevel } from '@/data/mockData';

export const Leaderboard = () => {
  const { teams } = useApp();

  const leaderboardData: LeaderboardEntry[] = useMemo(() => {
    return teams
      .sort((a, b) => b.points - a.points)
      .map((team, index) => ({
        ...team,
        rank: index + 1,
        previousRank: index + 1 + Math.floor(Math.random() * 3) - 1, // Simulated
        progressToNextLevel: calculateProgressToNextLevel(team.points),
      }));
  }, [teams]);

  return (
    <section aria-labelledby="leaderboard-title">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center">
            <Trophy className="h-6 w-6 text-accent-foreground" aria-hidden="true" />
          </div>
          <div>
            <h1 id="leaderboard-title" className="font-display text-3xl font-bold gradient-text">
              Classement
            </h1>
            <p className="text-muted-foreground">
              {teams.length} équipes en compétition
            </p>
          </div>
        </div>
      </motion.div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {leaderboardData.slice(0, 3).map((entry, index) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className={`glass-card rounded-2xl p-6 text-center neon-border ${
              index === 0 ? 'md:order-2 border-accent/50' : index === 1 ? 'md:order-1' : 'md:order-3'
            }`}
          >
            <div className={`rank-badge mx-auto mb-4 ${
              index === 0 ? 'rank-1 w-16 h-16 text-2xl animate-float' : 
              index === 1 ? 'rank-2 w-14 h-14 text-xl' : 
              'rank-3 w-12 h-12'
            }`}>
              {index + 1}
            </div>
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
              {entry.logo ? (
                <img 
                  src={entry.logo} 
                  alt={`Logo de ${entry.name}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl">🎮</div>
              )}
            </div>
            <h3 className="font-display font-bold text-lg mb-1">{entry.name}</h3>
            <p className="font-display text-2xl font-bold text-accent mb-2">
              {entry.points.toLocaleString()}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Rest of leaderboard */}
      <div className="space-y-3" role="list" aria-label="Classement complet">
        {leaderboardData.slice(3).map((entry, index) => (
          <LeaderboardRow key={entry.id} entry={entry} index={index} />
        ))}
      </div>
    </section>
  );
};
