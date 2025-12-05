import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export const PointsManager = () => {
  const { teams, pointsHistory, addPointsToTeam } = useApp();
  const [selectedTeam, setSelectedTeam] = useState('');
  const [points, setPoints] = useState('');
  const [reason, setReason] = useState('');
  const [isAdding, setIsAdding] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeam || !points || !reason) return;

    const pointsValue = isAdding ? parseInt(points) : -parseInt(points);
    addPointsToTeam(selectedTeam, pointsValue, reason);
    
    setPoints('');
    setReason('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Form */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-card rounded-2xl p-6"
      >
        <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
            {isAdding ? <Plus className="h-5 w-5 text-accent" /> : <Minus className="h-5 w-5 text-destructive" />}
          </div>
          Gérer les Points
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2 mb-4">
            <Button
              type="button"
              variant={isAdding ? 'default' : 'outline'}
              onClick={() => setIsAdding(true)}
              className="flex-1"
            >
              <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
              Ajouter
            </Button>
            <Button
              type="button"
              variant={!isAdding ? 'destructive' : 'outline'}
              onClick={() => setIsAdding(false)}
              className="flex-1"
            >
              <Minus className="h-4 w-4 mr-2" aria-hidden="true" />
              Retirer
            </Button>
          </div>

          <div>
            <Label htmlFor="team-select">Équipe</Label>
            <Select value={selectedTeam} onValueChange={setSelectedTeam}>
              <SelectTrigger id="team-select">
                <SelectValue placeholder="Sélectionner une équipe" />
              </SelectTrigger>
              <SelectContent>
                {teams.map((team) => (
                  <SelectItem key={team.id} value={team.id}>
                    {team.logo} {team.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="points-input">Points</Label>
            <Input
              id="points-input"
              type="number"
              min="1"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder="Nombre de points"
            />
          </div>

          <div>
            <Label htmlFor="reason-input">Raison</Label>
            <Input
              id="reason-input"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Raison de la modification"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            variant={isAdding ? 'default' : 'destructive'}
            disabled={!selectedTeam || !points || !reason}
          >
            {isAdding ? 'Ajouter' : 'Retirer'} les points
          </Button>
        </form>
      </motion.div>

      {/* History */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-card rounded-2xl p-6"
      >
        <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
            <History className="h-5 w-5 text-secondary" />
          </div>
          Historique
        </h3>

        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {pointsHistory.slice(0, 10).map((entry) => {
            const team = teams.find(t => t.id === entry.teamId);
            return (
              <div
                key={entry.id}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{team?.logo}</span>
                  <div>
                    <p className="font-medium text-sm">{team?.name}</p>
                    <p className="text-xs text-muted-foreground">{entry.reason}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-display font-bold ${entry.points > 0 ? 'text-success' : 'text-destructive'}`}>
                    {entry.points > 0 ? '+' : ''}{entry.points}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(entry.timestamp, 'dd/MM HH:mm', { locale: fr })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
