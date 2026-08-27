export type CategoryIcon = 'flask' | 'globe' | 'bulb' | 'film';

export interface QuizCategory {
  id: string;
  title: string;
  description: string;
  icon: CategoryIcon;
  color: string;
}

export interface QuizQuestion {
  id: string;
  categoryId: string;
  prompt: string;
  options: string[];
  correctOptionIndex: number;
}

export interface QuizResult {
  id: string;
  categoryId: string;
  categoryTitle: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'learner';
}

export interface Session {
  token: string;
  userId: string;
  name: string;
  email: string;
  role: 'learner';
}
