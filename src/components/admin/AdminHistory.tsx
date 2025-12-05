import { motion } from 'framer-motion';
import { History, User, Plus, Edit, Trash2, ArrowRight, Trophy, Target } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const getActionIcon = (action: string) => {
  if (action.includes('POINTS')) return <Trophy className="h-4 w-4 text-accent" />;
  if (action.includes('CREATE')) return <Plus className="h-4 w-4 text-success" />;
  if (action.includes('UPDATE')) return <Edit className="h-4 w-4 text-primary" />;
  if (action.includes('DELETE')) return <Trash2 className="h-4 w-4 text-destructive" />;
  if (action.includes('MOVE')) return <ArrowRight className="h-4 w-4 text-secondary" />;
  if (action.includes('CHALLENGE')) return <Target className="h-4 w-4 text-secondary" />;
  return <User className="h-4 w-4 text-muted-foreground" />;
};

export const AdminHistory = () => {
  const { adminActions } = useApp();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
          <History className="h-5 w-5 text-muted-foreground" />
        </div>
        Historique des Actions
      </h3>

      <div className="space-y-3 max-h-[500px] overflow-y-auto" role="log" aria-label="Historique des actions administratives">
        {adminActions.map((action, index) => (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted/80 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center flex-shrink-0">
              {getActionIcon(action.action)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{action.details}</p>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <span>{action.adminName}</span>
                <span>•</span>
                <time dateTime={action.timestamp.toISOString()}>
                  {format(action.timestamp, 'dd MMM yyyy HH:mm', { locale: fr })}
                </time>
              </div>
            </div>
          </motion.div>
        ))}

        {adminActions.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            Aucune action enregistrée
          </p>
        )}
      </div>
    </motion.div>
  );
};
