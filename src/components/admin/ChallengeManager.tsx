import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Target, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { Challenge } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export const ChallengeManager = () => {
  const { challenges, addChallenge, updateChallenge, deleteChallenge } = useApp();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState<Challenge | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    points: '',
    deadline: '',
    status: 'active' as Challenge['status'],
  });

  const resetForm = () => {
    setFormData({ title: '', description: '', points: '', deadline: '', status: 'active' });
    setEditingChallenge(null);
  };

  const handleCreate = () => {
    if (!formData.title || !formData.points || !formData.deadline) return;
    addChallenge({
      title: formData.title,
      description: formData.description,
      points: parseInt(formData.points),
      deadline: new Date(formData.deadline),
      status: formData.status,
    });
    resetForm();
    setIsCreateOpen(false);
  };

  const handleUpdate = () => {
    if (!editingChallenge || !formData.title || !formData.points || !formData.deadline) return;
    updateChallenge(editingChallenge.id, {
      title: formData.title,
      description: formData.description,
      points: parseInt(formData.points),
      deadline: new Date(formData.deadline),
      status: formData.status,
    });
    resetForm();
  };

  const openEditDialog = (challenge: Challenge) => {
    setEditingChallenge(challenge);
    setFormData({
      title: challenge.title,
      description: challenge.description,
      points: challenge.points.toString(),
      deadline: format(challenge.deadline, 'yyyy-MM-dd'),
      status: challenge.status,
    });
  };

  const ChallengeForm = ({ isEdit = false }: { isEdit?: boolean }) => (
    <div className="space-y-4">
      <div>
        <Label htmlFor="challenge-title">Titre</Label>
        <Input
          id="challenge-title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Nom du challenge"
        />
      </div>
      <div>
        <Label htmlFor="challenge-description">Description</Label>
        <Textarea
          id="challenge-description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Description du challenge"
          rows={3}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="challenge-points">Points</Label>
          <Input
            id="challenge-points"
            type="number"
            min="1"
            value={formData.points}
            onChange={(e) => setFormData({ ...formData, points: e.target.value })}
            placeholder="100"
          />
        </div>
        <div>
          <Label htmlFor="challenge-deadline">Deadline</Label>
          <Input
            id="challenge-deadline"
            type="date"
            value={formData.deadline}
            onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
          />
        </div>
      </div>
      <div>
        <Label>Statut</Label>
        <Select
          value={formData.status}
          onValueChange={(v: Challenge['status']) => setFormData({ ...formData, status: v })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Actif</SelectItem>
            <SelectItem value="completed">Terminé</SelectItem>
            <SelectItem value="expired">Expiré</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button
        onClick={isEdit ? handleUpdate : handleCreate}
        className="w-full"
        disabled={!formData.title || !formData.points || !formData.deadline}
      >
        {isEdit ? 'Mettre à jour' : 'Créer le challenge'}
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-xl flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
            <Target className="h-5 w-5 text-secondary" />
          </div>
          Gestion des Challenges
        </h3>

        <Dialog open={isCreateOpen} onOpenChange={(open) => { setIsCreateOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button variant="neon">
              <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
              Nouveau challenge
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Créer un challenge</DialogTitle>
            </DialogHeader>
            <ChallengeForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Challenges List */}
      <div className="space-y-4">
        <AnimatePresence>
          {challenges.map((challenge) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-display font-bold text-lg">{challenge.title}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      challenge.status === 'active' ? 'bg-success/20 text-success' :
                      challenge.status === 'completed' ? 'bg-primary/20 text-primary' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {challenge.status === 'active' ? 'Actif' : challenge.status === 'completed' ? 'Terminé' : 'Expiré'}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3">{challenge.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-accent font-display font-bold">
                      🏆 {challenge.points} pts
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      {format(challenge.deadline, 'dd MMM yyyy', { locale: fr })}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(challenge)}
                        aria-label={`Modifier ${challenge.title}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Modifier le challenge</DialogTitle>
                      </DialogHeader>
                      <ChallengeForm isEdit />
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteChallenge(challenge.id)}
                    aria-label={`Supprimer ${challenge.title}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
