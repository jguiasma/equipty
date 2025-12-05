import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, Star, Users, Calendar, Clock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useApp } from '@/context/AppContext';
import { calculateProgressToNextLevel, LEVEL_THRESHOLDS } from '@/data/mockData';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Helmet } from 'react-helmet-async';

const TeamDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { teams, pointsHistory } = useApp();
  
  const team = teams.find(t => t.id === id);
  const teamHistory = pointsHistory.filter(h => h.teamId === id).slice(0, 10);
  const progress = team ? calculateProgressToNextLevel(team.points) : 0;
  const pointsToNextLevel = team ? LEVEL_THRESHOLDS[team.level] - team.points : 0;

  if (!team) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h1 className="font-display text-2xl font-bold mb-4">Équipe non trouvée</h1>
          <Link to="/teams">
            <Button>Retour aux équipes</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const rank = teams.sort((a, b) => b.points - a.points).findIndex(t => t.id === id) + 1;

  return (
    <>
      <Helmet>
        <title>{team.name} - Challenge Arena</title>
        <meta name="description" content={`${team.name}: ${team.slogan}. ${team.points} points, niveau ${team.level}, ${team.badges.length} badges.`} />
      </Helmet>
      <Layout>
        <Link to="/teams" className="inline-block mb-6">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour aux équipes
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-8 mb-8 neon-border"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
              {team.logo ? (
                <img 
                  src={team.logo} 
                  alt={`Logo de ${team.name}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-5xl">🎮</div>
              )}
            </div>
            <div className="text-center md:text-left flex-1">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                <h1 className="font-display text-3xl font-bold">{team.name}</h1>
                <span className={`rank-badge ${
                  rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : 'bg-muted text-muted-foreground'
                }`}>
                  #{rank}
                </span>
              </div>
              <p className="text-xl text-muted-foreground">{team.slogan}</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="text-center p-4 rounded-2xl bg-muted/50">
              <Trophy className="h-6 w-6 mx-auto mb-2 text-accent" aria-hidden="true" />
              <p className="font-display text-3xl font-bold text-accent">{team.points.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Points</p>
            </div>
            <div className="text-center p-4 rounded-2xl bg-muted/50">
              <Star className="h-6 w-6 mx-auto mb-2 text-primary" aria-hidden="true" />
              <p className="font-display text-3xl font-bold">{team.level}</p>
              <p className="text-sm text-muted-foreground">Niveau</p>
            </div>
            <div className="text-center p-4 rounded-2xl bg-muted/50">
              <Users className="h-6 w-6 mx-auto mb-2 text-secondary" aria-hidden="true" />
              <p className="font-display text-3xl font-bold">{team.members.length}</p>
              <p className="text-sm text-muted-foreground">Membres</p>
            </div>
            <div className="text-center p-4 rounded-2xl bg-muted/50">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-success" aria-hidden="true" />
              <p className="font-display text-3xl font-bold">{team.badges.length}</p>
              <p className="text-sm text-muted-foreground">Badges</p>
            </div>
          </div>

          {/* Level Progress */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium">Progression vers le niveau {team.level + 1}</span>
              <span className="text-muted-foreground">{pointsToNextLevel > 0 ? `${pointsToNextLevel} points restants` : 'Niveau max!'}</span>
            </div>
            <Progress value={progress} className="h-4" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Members */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-secondary" aria-hidden="true" />
              Membres
            </h2>
            <div className="space-y-3">
              {team.members.map((member) => (
                <div key={member.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 text-accent" aria-hidden="true" />
              Accomplissements
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {team.badges.map((badge) => (
                <div key={badge.id} className="p-3 rounded-xl bg-muted/50 text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <Star className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <p className="font-medium text-sm">{badge.name}</p>
                  <p className="text-xs text-muted-foreground">{badge.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* History */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
              Historique
            </h2>
            <div className="space-y-3">
              {teamHistory.length > 0 ? (
                teamHistory.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                    <div>
                      <p className="text-sm font-medium">{entry.reason}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(entry.timestamp, 'dd MMM yyyy', { locale: fr })}
                      </p>
                    </div>
                    <span className={`font-display font-bold ${entry.points > 0 ? 'text-success' : 'text-destructive'}`}>
                      {entry.points > 0 ? '+' : ''}{entry.points}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-4">Aucun historique</p>
              )}
            </div>
          </motion.div>
        </div>
      </Layout>
    </>
  );
};

export default TeamDetail;
