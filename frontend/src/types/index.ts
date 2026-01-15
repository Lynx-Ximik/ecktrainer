export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Pathology {
  id: string;
  name: string;
  description?: string;
  code?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PathologyCoordinates {
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
}

export interface FilmPathology {
  id: string;
  filmId: string;
  pathologyId: string;
  pathology: Pathology;
  coordinates?: PathologyCoordinates;
  notes?: string;
  createdAt: string;
}

export enum DifficultyLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  EXPERT = 'expert',
}

export interface EcgFilm {
  id: string;
  title: string;
  description?: string;
  imagePath: string;
  difficulty: DifficultyLevel;
  categoryId: string;
  category: Category;
  filmPathologies: FilmPathology[];
  explanation?: string;
  isTrainingMode: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SelectedPathologyData {
  pathologyId: string;
  coordinates?: PathologyCoordinates;
}

export interface AttemptResult {
  correct: string[];
  incorrect: string[];
  missed: string[];
  totalScore: number;
  maxScore: number;
  percentage: number;
}

export interface Attempt {
  id: string;
  userId?: string;
  filmId: string;
  film: EcgFilm;
  selectedPathologies: SelectedPathologyData[];
  result: AttemptResult;
  score: number;
  timeSpent?: number;
  createdAt: string;
}

export interface CreateAttemptDto {
  userId?: string;
  filmId: string;
  selectedPathologies: SelectedPathologyData[];
  timeSpent?: number;
}
