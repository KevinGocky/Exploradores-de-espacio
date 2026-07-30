export type ViewMode =
  | 'home'
  | 'problem'
  | 'missions'
  | 'coding-game'
  | 'locate-objects'
  | 'activities'
  | 'passport'
  | 'rewards'
  | 'evidence'
  | 'progress'
  | 'chat'
  | 'settings';

export type ActivitySubmenu = 'stories' | 'quiz' | 'planet-lab';

export interface UserProfile {
  name: string;
  rank: string;
  level: number;
  stars: number;
  medals: number;
  flightTimeHours: number;
  flightTimeMinutes: number;
  planetsVisited: number;
  achievementsUnlocked: number;
  totalAchievements: number;
  idGalactico: string;
  avatarUrl: string;
  progressPercent: number;
  energyCrystals: number;
  crystalsNeeded: number;
}

export interface Mission {
  id: string;
  title: string;
  level: number;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  starsReward: number;
  completed: boolean;
  image: string;
  isSpecialCodeGame?: boolean;
  description: string;
}

export interface Medal {
  id: string;
  name: string;
  icon: string;
  bgClass: string;
  unlocked: boolean;
  description: string;
}

export interface Sticker {
  id: string;
  name: string;
  icon: string;
  bgClass: string;
  rotation: string;
  unlocked: boolean;
}

export interface CommandBlock {
  id: string;
  type: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
  label: string;
  code: string;
  icon: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  funFact: string;
}

export interface CosmicStory {
  title: string;
  story: string;
  planet: string;
}

export type EvidenceType = 'photo' | 'video' | 'worksheet' | 'note';

export interface MissionEvidence {
  id: string;
  missionTitle: string;
  date: string;
  starsEarned: number;
  notes: string;
  badgeIcon: string;
  type?: EvidenceType;
  mediaUrl?: string;
  familyComment?: string;
  worksheetData?: {
    studentName: string;
    classroom: string;
    score: string;
    evaluatedSkills: { skill: string; completed: boolean }[];
    teacherNotes?: string;
  };
}
