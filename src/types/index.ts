export interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  role: string;
  joinedAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  unlockedAt?: Date;
}

export interface PointsHistoryEntry {
  id: string;
  teamId: string;
  points: number;
  reason: string;
  timestamp: Date;
  adminId: string;
}

export interface Team {
  id: string;
  name: string;
  logo?: string;
  slogan: string;
  members: TeamMember[];
  points: number;
  level: number;
  badges: Badge[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  deadline: Date;
  status: 'active' | 'completed' | 'expired';
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
}

export interface AdminAction {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  details: string;
  timestamp: Date;
}

export type ThemeMode = 'dark' | 'light' | 'high-contrast';

export interface LeaderboardEntry extends Team {
  rank: number;
  previousRank?: number;
  progressToNextLevel: number;
}
