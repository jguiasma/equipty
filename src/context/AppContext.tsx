import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Team, Challenge, User, ThemeMode, PointsHistoryEntry, AdminAction } from '@/types';
import { mockTeams, mockChallenges, mockCurrentUser, mockPointsHistory, mockAdminActions, calculateLevel, availableBadges } from '@/data/mockData';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

interface AppContextType {
  teams: Team[];
  challenges: Challenge[];
  currentUser: User;
  pointsHistory: PointsHistoryEntry[];
  adminActions: AdminAction[];
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  addTeam: (team: Omit<Team, 'id' | 'createdAt' | 'updatedAt' | 'level' | 'badges'>) => void;
  updateTeam: (id: string, updates: Partial<Team>) => void;
  deleteTeam: (id: string) => void;
  addPointsToTeam: (teamId: string, points: number, reason: string) => void;
  addChallenge: (challenge: Omit<Challenge, 'id' | 'createdAt'>) => void;
  updateChallenge: (id: string, updates: Partial<Challenge>) => void;
  deleteChallenge: (id: string) => void;
  moveMember: (memberId: string, fromTeamId: string, toTeamId: string) => void;
  addMember: (teamId: string, member: { name: string; role: string }) => void;
  removeMember: (teamId: string, memberId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [teams, setTeams] = useState<Team[]>(mockTeams);
  const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);
  const [pointsHistory, setPointsHistory] = useState<PointsHistoryEntry[]>(mockPointsHistory);
  const [adminActions, setAdminActions] = useState<AdminAction[]>(mockAdminActions);
  const [themeMode, setThemeModeState] = useState<ThemeMode>('dark');
  const currentUser = mockCurrentUser;

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00d4ff', '#a855f7', '#fbbf24'],
    });
  };

  const logAdminAction = useCallback((action: string, details: string) => {
    const newAction: AdminAction = {
      id: Date.now().toString(),
      adminId: currentUser.id,
      adminName: currentUser.name,
      action,
      details,
      timestamp: new Date(),
    };
    setAdminActions(prev => [newAction, ...prev]);
  }, [currentUser]);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    document.documentElement.classList.remove('dark', 'light', 'high-contrast');
    if (mode !== 'dark') {
      document.documentElement.classList.add(mode);
    }
  }, []);

  const checkAndUnlockBadges = useCallback((team: Team): Team['badges'] => {
    const unlockedBadges = [...team.badges];
    
    // Check for level 5 badge
    if (team.level >= 5 && !unlockedBadges.find(b => b.id === '7')) {
      const badge = availableBadges.find(b => b.id === '7');
      if (badge) {
        unlockedBadges.push({ ...badge, unlockedAt: new Date() });
        toast.success(`🎓 Badge débloqué: ${badge.name}!`);
        triggerConfetti();
      }
    }
    
    // Check for 5000 points badge
    if (team.points >= 5000 && !unlockedBadges.find(b => b.id === '8')) {
      const badge = availableBadges.find(b => b.id === '8');
      if (badge) {
        unlockedBadges.push({ ...badge, unlockedAt: new Date() });
        toast.success(`👑 Badge débloqué: ${badge.name}!`);
        triggerConfetti();
      }
    }
    
    // Check for 5+ members badge
    if (team.members.length >= 5 && !unlockedBadges.find(b => b.id === '3')) {
      const badge = availableBadges.find(b => b.id === '3');
      if (badge) {
        unlockedBadges.push({ ...badge, unlockedAt: new Date() });
        toast.success(`🤝 Badge débloqué: ${badge.name}!`);
      }
    }
    
    return unlockedBadges;
  }, []);

  const addTeam = useCallback((teamData: Omit<Team, 'id' | 'createdAt' | 'updatedAt' | 'level' | 'badges'>) => {
    const newTeam: Team = {
      ...teamData,
      id: Date.now().toString(),
      level: calculateLevel(teamData.points),
      badges: [{ ...availableBadges[0], unlockedAt: new Date() }],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTeams(prev => [...prev, newTeam]);
    logAdminAction('CREATE_TEAM', `Création de l'équipe ${newTeam.name}`);
    toast.success(`Équipe "${newTeam.name}" créée!`);
  }, [logAdminAction]);

  const updateTeam = useCallback((id: string, updates: Partial<Team>) => {
    setTeams(prev => prev.map(team => {
      if (team.id !== id) return team;
      const updatedTeam = { ...team, ...updates, updatedAt: new Date() };
      return updatedTeam;
    }));
    logAdminAction('UPDATE_TEAM', `Mise à jour de l'équipe ID: ${id}`);
    toast.success('Équipe mise à jour!');
  }, [logAdminAction]);

  const deleteTeam = useCallback((id: string) => {
    const team = teams.find(t => t.id === id);
    setTeams(prev => prev.filter(t => t.id !== id));
    logAdminAction('DELETE_TEAM', `Suppression de l'équipe ${team?.name}`);
    toast.success('Équipe supprimée!');
  }, [teams, logAdminAction]);

  const addPointsToTeam = useCallback((teamId: string, points: number, reason: string) => {
    setTeams(prev => prev.map(team => {
      if (team.id !== teamId) return team;
      const newPoints = Math.max(0, team.points + points);
      const newLevel = calculateLevel(newPoints);
      const leveledUp = newLevel > team.level;
      
      let updatedTeam = {
        ...team,
        points: newPoints,
        level: newLevel,
        updatedAt: new Date(),
      };
      
      updatedTeam.badges = checkAndUnlockBadges(updatedTeam);
      
      if (leveledUp) {
        toast.success(`🎉 ${team.name} passe au niveau ${newLevel}!`);
        triggerConfetti();
      }
      
      return updatedTeam;
    }));

    const historyEntry: PointsHistoryEntry = {
      id: Date.now().toString(),
      teamId,
      points,
      reason,
      timestamp: new Date(),
      adminId: currentUser.id,
    };
    setPointsHistory(prev => [historyEntry, ...prev]);
    
    const team = teams.find(t => t.id === teamId);
    logAdminAction('ADD_POINTS', `${points > 0 ? '+' : ''}${points} points à ${team?.name}: ${reason}`);
    toast.success(`${points > 0 ? '+' : ''}${points} points pour ${team?.name}!`);
  }, [teams, currentUser, logAdminAction, checkAndUnlockBadges]);

  const addChallenge = useCallback((challengeData: Omit<Challenge, 'id' | 'createdAt'>) => {
    const newChallenge: Challenge = {
      ...challengeData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setChallenges(prev => [...prev, newChallenge]);
    logAdminAction('CREATE_CHALLENGE', `Création du challenge ${newChallenge.title}`);
    toast.success(`Challenge "${newChallenge.title}" créé!`);
  }, [logAdminAction]);

  const updateChallenge = useCallback((id: string, updates: Partial<Challenge>) => {
    setChallenges(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    logAdminAction('UPDATE_CHALLENGE', `Mise à jour du challenge ID: ${id}`);
    toast.success('Challenge mis à jour!');
  }, [logAdminAction]);

  const deleteChallenge = useCallback((id: string) => {
    const challenge = challenges.find(c => c.id === id);
    setChallenges(prev => prev.filter(c => c.id !== id));
    logAdminAction('DELETE_CHALLENGE', `Suppression du challenge ${challenge?.title}`);
    toast.success('Challenge supprimé!');
  }, [challenges, logAdminAction]);

  const moveMember = useCallback((memberId: string, fromTeamId: string, toTeamId: string) => {
    let memberName = '';
    setTeams(prev => {
      const fromTeam = prev.find(t => t.id === fromTeamId);
      const member = fromTeam?.members.find(m => m.id === memberId);
      memberName = member?.name || '';
      
      return prev.map(team => {
        if (team.id === fromTeamId) {
          return { ...team, members: team.members.filter(m => m.id !== memberId) };
        }
        if (team.id === toTeamId && member) {
          const updatedTeam = { ...team, members: [...team.members, member] };
          updatedTeam.badges = checkAndUnlockBadges(updatedTeam);
          return updatedTeam;
        }
        return team;
      });
    });
    
    const fromTeam = teams.find(t => t.id === fromTeamId);
    const toTeam = teams.find(t => t.id === toTeamId);
    logAdminAction('MOVE_MEMBER', `${memberName} déplacé de ${fromTeam?.name} vers ${toTeam?.name}`);
    toast.success(`Membre déplacé vers ${toTeam?.name}!`);
  }, [teams, logAdminAction, checkAndUnlockBadges]);

  const addMember = useCallback((teamId: string, memberData: { name: string; role: string }) => {
    setTeams(prev => prev.map(team => {
      if (team.id !== teamId) return team;
      const newMember = {
        id: Date.now().toString(),
        ...memberData,
        joinedAt: new Date(),
      };
      const updatedTeam = { ...team, members: [...team.members, newMember] };
      updatedTeam.badges = checkAndUnlockBadges(updatedTeam);
      return updatedTeam;
    }));
    
    const team = teams.find(t => t.id === teamId);
    logAdminAction('ADD_MEMBER', `${memberData.name} ajouté à ${team?.name}`);
    toast.success(`${memberData.name} ajouté à l'équipe!`);
  }, [teams, logAdminAction, checkAndUnlockBadges]);

  const removeMember = useCallback((teamId: string, memberId: string) => {
    let memberName = '';
    setTeams(prev => prev.map(team => {
      if (team.id !== teamId) return team;
      const member = team.members.find(m => m.id === memberId);
      memberName = member?.name || '';
      return { ...team, members: team.members.filter(m => m.id !== memberId) };
    }));
    
    const team = teams.find(t => t.id === teamId);
    logAdminAction('REMOVE_MEMBER', `${memberName} retiré de ${team?.name}`);
    toast.success('Membre retiré de l\'équipe!');
  }, [teams, logAdminAction]);

  return (
    <AppContext.Provider value={{
      teams,
      challenges,
      currentUser,
      pointsHistory,
      adminActions,
      themeMode,
      setThemeMode,
      addTeam,
      updateTeam,
      deleteTeam,
      addPointsToTeam,
      addChallenge,
      updateChallenge,
      deleteChallenge,
      moveMember,
      addMember,
      removeMember,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
