import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Users, UserPlus, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';

export const TeamManager = () => {
  const { teams, addTeam, updateTeam, deleteTeam, addMember, removeMember, moveMember } = useApp();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<string | null>(null);
  const [newTeam, setNewTeam] = useState({ name: '', logo: '', slogan: '' });
  const [newMember, setNewMember] = useState({ name: '', role: '' });
  const [moveData, setMoveData] = useState({ memberId: '', fromTeamId: '', toTeamId: '' });

  const handleCreateTeam = () => {
    if (!newTeam.name) return;
    addTeam({
      ...newTeam,
      members: [],
      points: 0,
    });
    setNewTeam({ name: '', logo: '', slogan: '' });
    setIsCreateOpen(false);
  };

  const handleAddMember = (teamId: string) => {
    if (!newMember.name || !newMember.role) return;
    addMember(teamId, newMember);
    setNewMember({ name: '', role: '' });
  };

  const handleMoveMember = () => {
    if (!moveData.memberId || !moveData.fromTeamId || !moveData.toTeamId) return;
    moveMember(moveData.memberId, moveData.fromTeamId, moveData.toTeamId);
    setMoveData({ memberId: '', fromTeamId: '', toTeamId: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-xl flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Users className="h-5 w-5 text-primary" />
          </div>
          Gestion des Équipes
        </h3>

        <div className="flex gap-2">
          {/* Move Member Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <ArrowRight className="h-4 w-4 mr-2" aria-hidden="true" />
                Déplacer membre
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Déplacer un membre</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Équipe d'origine</Label>
                  <Select value={moveData.fromTeamId} onValueChange={(v) => setMoveData({ ...moveData, fromTeamId: v, memberId: '' })}>
                    <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team.id} value={team.id}>
                          {team.logo} {team.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {moveData.fromTeamId && (
                  <div>
                    <Label>Membre</Label>
                    <Select value={moveData.memberId} onValueChange={(v) => setMoveData({ ...moveData, memberId: v })}>
                      <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                      <SelectContent>
                        {teams.find(t => t.id === moveData.fromTeamId)?.members.map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            {member.name} ({member.role})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <Label>Équipe de destination</Label>
                  <Select value={moveData.toTeamId} onValueChange={(v) => setMoveData({ ...moveData, toTeamId: v })}>
                    <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>
                      {teams.filter(t => t.id !== moveData.fromTeamId).map((team) => (
                        <SelectItem key={team.id} value={team.id}>
                          {team.logo} {team.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleMoveMember} className="w-full" disabled={!moveData.memberId || !moveData.toTeamId}>
                  Déplacer
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Create Team Dialog */}
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button variant="neon">
                <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
                Nouvelle équipe
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Créer une équipe</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="team-name">Nom de l'équipe</Label>
                  <Input
                    id="team-name"
                    value={newTeam.name}
                    onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                    placeholder="Les Innovateurs"
                  />
                </div>
                <div>
                  <Label htmlFor="team-logo">Logo (emoji)</Label>
                  <Input
                    id="team-logo"
                    value={newTeam.logo}
                    onChange={(e) => setNewTeam({ ...newTeam, logo: e.target.value })}
                    placeholder="🚀"
                  />
                </div>
                <div>
                  <Label htmlFor="team-slogan">Slogan</Label>
                  <Input
                    id="team-slogan"
                    value={newTeam.slogan}
                    onChange={(e) => setNewTeam({ ...newTeam, slogan: e.target.value })}
                    placeholder="Notre devise"
                  />
                </div>
                <Button onClick={handleCreateTeam} className="w-full">
                  Créer l'équipe
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence>
          {teams.map((team) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{team.logo || '🎮'}</span>
                  <div>
                    <h4 className="font-display font-bold">{team.name}</h4>
                    <p className="text-sm text-muted-foreground">{team.slogan}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditingTeam(editingTeam === team.id ? null : team.id)}
                    aria-label={`Modifier ${team.name}`}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTeam(team.id)}
                    aria-label={`Supprimer ${team.name}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>

              {/* Members */}
              <div className="space-y-2 mb-4">
                <p className="text-sm font-medium text-muted-foreground">
                  Membres ({team.members.length})
                </p>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {team.members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
                    >
                      <div>
                        <p className="text-sm font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.role}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => removeMember(team.id, member.id)}
                        aria-label={`Retirer ${member.name}`}
                      >
                        <Trash2 className="h-3 w-3 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Member */}
              {editingTeam === team.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-border pt-4 space-y-2"
                >
                  <p className="text-sm font-medium flex items-center gap-2">
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    Ajouter un membre
                  </p>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Nom"
                      value={newMember.name}
                      onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                      className="flex-1"
                    />
                    <Input
                      placeholder="Rôle"
                      value={newMember.role}
                      onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                      className="flex-1"
                    />
                    <Button
                      size="icon"
                      onClick={() => handleAddMember(team.id)}
                      disabled={!newMember.name || !newMember.role}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
