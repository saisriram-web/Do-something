export type Difficulty = 'Easy' | 'Medium' | 'Chaotic';

export type Tag =
  | 'Quick'
  | 'Outdoors'
  | 'Indoors'
  | 'Cheap/free'
  | 'Food'
  | 'Social'
  | 'Creative'
  | 'Chaotic';

export type AgeGroup =
  | 'All Ages'
  | 'Kids (6-12)'
  | 'Teens (13-17)'
  | 'Adults (18+)'
  | 'Seniors (60+)';

export interface Adventure {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  time: string;
  budget?: string;
  emoji: string;
  tags: Tag[];
  ageGroup?: AgeGroup;
  suitableAgeGroups?: AgeGroup[];
  isAiGenerated?: boolean;
  customPrompt?: string;
}

export interface UserStats {
  completedCount: number;
  currentStreak: number;
  totalXp: number;
  favoriteDifficulty?: Difficulty;
}

export interface CompletedAdventure {
  adventureId: string;
  completedAt: string;
  adventure: Adventure; // Snapshot of the adventure
}

export interface UserProfile {
  stats: UserStats;
  history: CompletedAdventure[];
  preferences: {
    activeFilters: Tag[];
    ageGroup?: AgeGroup;
  };
}

