import { motion } from 'framer-motion';
import { Calendar, Trophy, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Challenge } from '@/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format, differenceInDays, isPast } from 'date-fns';
import { fr } from 'date-fns/locale';

interface ChallengeCardProps {
  challenge: Challenge;
}

export const ChallengeCard = ({ challenge }: ChallengeCardProps) => {
  const daysLeft = differenceInDays(challenge.deadline, new Date());
  const isExpired = isPast(challenge.deadline);
  const isUrgent = daysLeft <= 3 && !isExpired;

  const getStatusBadge = () => {
    if (challenge.status === 'completed') {
      return (
        <Badge className="bg-success/20 text-success border-success/30">
          <CheckCircle className="h-3 w-3 mr-1" aria-hidden="true" />
          Terminé
        </Badge>
      );
    }
    if (isExpired) {
      return (
        <Badge className="bg-muted text-muted-foreground border-muted">
          <Clock className="h-3 w-3 mr-1" aria-hidden="true" />
          Expiré
        </Badge>
      );
    }
    if (isUrgent) {
      return (
        <Badge className="bg-destructive/20 text-destructive border-destructive/30 animate-pulse">
          <AlertCircle className="h-3 w-3 mr-1" aria-hidden="true" />
          {daysLeft} jour{daysLeft > 1 ? 's' : ''} restant{daysLeft > 1 ? 's' : ''}
        </Badge>
      );
    }
    return (
      <Badge className="bg-primary/20 text-primary border-primary/30">
        <Clock className="h-3 w-3 mr-1" aria-hidden="true" />
        En cours
      </Badge>
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={cn(
        'glass-card rounded-2xl p-6 transition-all duration-200',
        challenge.status === 'active' && !isExpired && 'hover:neon-border'
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-display font-bold text-xl mb-2">{challenge.title}</h3>
          {getStatusBadge()}
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/20 text-accent">
          <Trophy className="h-5 w-5" aria-hidden="true" />
          <span className="font-display font-bold text-lg">{challenge.points}</span>
        </div>
      </div>

      <p className="text-muted-foreground mb-4 line-clamp-2">
        {challenge.description}
      </p>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Deadline: {format(challenge.deadline, 'dd MMM yyyy', { locale: fr })}</span>
        </div>
      </div>
    </motion.article>
  );
};
