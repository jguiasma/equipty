import { Team, Challenge, Badge, PointsHistoryEntry, AdminAction, User } from '@/types';

export const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 3500, 5500, 8000, 12000];

export const calculateLevel = (points: number): number => {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (points >= LEVEL_THRESHOLDS[i]) {
      return i + 1;
    }
  }
  return 1;
};

export const calculateProgressToNextLevel = (points: number): number => {
  const level = calculateLevel(points);
  if (level >= LEVEL_THRESHOLDS.length) return 100;
  
  const currentThreshold = LEVEL_THRESHOLDS[level - 1];
  const nextThreshold = LEVEL_THRESHOLDS[level];
  const progress = ((points - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
  return Math.min(100, Math.max(0, progress));
};

export const availableBadges: Badge[] = [
  { id: '1', name: 'Premier Pas', description: 'Première participation', icon: '🚀', color: 'cyan' },
  { id: '2', name: 'Étoile Montante', description: 'Atteindre 100 points', icon: '⭐', color: 'gold' },
  { id: '3', name: 'Équipe Soudée', description: '5 membres ou plus', icon: '🤝', color: 'purple' },
  { id: '4', name: 'Champion', description: 'Atteindre le top 3', icon: '🏆', color: 'gold' },
  { id: '5', name: 'Innovateur', description: 'Compléter un défi créatif', icon: '💡', color: 'pink' },
  { id: '6', name: 'Persévérant', description: 'Participer 7 jours consécutifs', icon: '🔥', color: 'orange' },
  { id: '7', name: 'Expert', description: 'Atteindre le niveau 5', icon: '🎓', color: 'green' },
  { id: '8', name: 'Légende', description: 'Atteindre 5000 points', icon: '👑', color: 'gold' },
];

export const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Les Innovateurs',
    logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop',
    slogan: 'Innover pour transformer',
    members: [
      { id: '1', name: 'Alice Martin', role: 'Capitaine', joinedAt: new Date('2024-01-15') },
      { id: '2', name: 'Bob Dupont', role: 'Développeur', joinedAt: new Date('2024-01-16') },
      { id: '3', name: 'Clara Petit', role: 'Designer', joinedAt: new Date('2024-01-17') },
      { id: '4', name: 'David Chen', role: 'Analyste', joinedAt: new Date('2024-01-18') },
      { id: '5', name: 'Emma Wilson', role: 'Marketer', joinedAt: new Date('2024-01-19') },
    ],
    points: 2450,
    level: 6,
    badges: [availableBadges[0], availableBadges[1], availableBadges[2], availableBadges[3]],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-01'),
  },
  {
    id: '2',
    name: 'Tech Titans',
    logo: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=200&fit=crop',
    slogan: 'La technologie au service de tous',
    members: [
      { id: '6', name: 'François Leroy', role: 'Capitaine', joinedAt: new Date('2024-01-15') },
      { id: '7', name: 'Gina Romano', role: 'Développeur', joinedAt: new Date('2024-01-16') },
      { id: '8', name: 'Hugo Bernard', role: 'DevOps', joinedAt: new Date('2024-01-17') },
    ],
    points: 1890,
    level: 5,
    badges: [availableBadges[0], availableBadges[1], availableBadges[6]],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-01'),
  },
  {
    id: '3',
    name: 'Creative Minds',
    logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop',
    slogan: 'La créativité sans limites',
    members: [
      { id: '9', name: 'Isabelle Moreau', role: 'Capitaine', joinedAt: new Date('2024-01-15') },
      { id: '10', name: 'Julien Costa', role: 'Designer', joinedAt: new Date('2024-01-16') },
      { id: '11', name: 'Karen Lopez', role: 'Illustratrice', joinedAt: new Date('2024-01-17') },
      { id: '12', name: 'Louis Roux', role: 'Motion Designer', joinedAt: new Date('2024-01-18') },
    ],
    points: 1650,
    level: 5,
    badges: [availableBadges[0], availableBadges[4]],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-01'),
  },
  {
    id: '4',
    name: 'Data Warriors',
    logo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=200&h=200&fit=crop',
    slogan: 'Les données parlent',
    members: [
      { id: '13', name: 'Marie Dubois', role: 'Capitaine', joinedAt: new Date('2024-01-15') },
      { id: '14', name: 'Nicolas Garnier', role: 'Data Scientist', joinedAt: new Date('2024-01-16') },
    ],
    points: 980,
    level: 4,
    badges: [availableBadges[0], availableBadges[1]],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-01'),
  },
  {
    id: '5',
    name: 'Green Coders',
    logo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=200&h=200&fit=crop',
    slogan: 'Code vert, avenir brillant',
    members: [
      { id: '15', name: 'Olivier Martin', role: 'Capitaine', joinedAt: new Date('2024-01-15') },
      { id: '16', name: 'Patricia Wang', role: 'Développeur', joinedAt: new Date('2024-01-16') },
      { id: '17', name: 'Quentin Blanc', role: 'Éco-consultant', joinedAt: new Date('2024-01-17') },
    ],
    points: 750,
    level: 3,
    badges: [availableBadges[0]],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-01'),
  },
];

export const mockChallenges: Challenge[] = [
  {
    id: '1',
    title: 'Hackathon Innovation',
    description: 'Développez une solution innovante pour améliorer la vie étudiante',
    points: 500,
    deadline: new Date('2024-12-20'),
    status: 'active',
    createdAt: new Date('2024-11-01'),
  },
  {
    id: '2',
    title: 'Design Sprint',
    description: 'Créez une maquette UI/UX pour une application mobile',
    points: 300,
    deadline: new Date('2024-12-15'),
    status: 'active',
    createdAt: new Date('2024-11-15'),
  },
  {
    id: '3',
    title: 'Code Review Challenge',
    description: 'Améliorez la qualité du code existant',
    points: 200,
    deadline: new Date('2024-12-10'),
    status: 'active',
    createdAt: new Date('2024-11-20'),
  },
  {
    id: '4',
    title: 'Quiz Tech',
    description: 'Testez vos connaissances techniques',
    points: 100,
    deadline: new Date('2024-12-05'),
    status: 'completed',
    createdAt: new Date('2024-11-25'),
  },
];

export const mockPointsHistory: PointsHistoryEntry[] = [
  { id: '1', teamId: '1', points: 100, reason: 'Victoire Quiz Tech', timestamp: new Date('2024-12-01'), adminId: 'admin1' },
  { id: '2', teamId: '1', points: 50, reason: 'Participation active', timestamp: new Date('2024-11-28'), adminId: 'admin1' },
  { id: '3', teamId: '2', points: 75, reason: 'Meilleur design', timestamp: new Date('2024-11-27'), adminId: 'admin1' },
  { id: '4', teamId: '3', points: -25, reason: 'Retard de soumission', timestamp: new Date('2024-11-26'), adminId: 'admin1' },
];

export const mockAdminActions: AdminAction[] = [
  { id: '1', adminId: 'admin1', adminName: 'Admin Principal', action: 'ADD_POINTS', details: '+100 points à Les Innovateurs', timestamp: new Date('2024-12-01') },
  { id: '2', adminId: 'admin1', adminName: 'Admin Principal', action: 'CREATE_CHALLENGE', details: 'Création du challenge Hackathon', timestamp: new Date('2024-11-01') },
  { id: '3', adminId: 'admin1', adminName: 'Admin Principal', action: 'MOVE_MEMBER', details: 'Bob Dupont déplacé vers Tech Titans', timestamp: new Date('2024-10-15') },
];

export const mockCurrentUser: User = {
  id: 'admin1',
  name: 'Admin Principal',
  email: 'admin@challenge.com',
  role: 'admin',
};
