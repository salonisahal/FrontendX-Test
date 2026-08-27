import { apiClient } from '../api/client';
import { storage } from '../storage';
import { QuizResult, Session } from '../types';
import { demoUsers, initialResults } from './mockData';

export const USE_MOCK = true;

async function readJson<T>(key: string, fallback: T): Promise<T> {
  const rawValue = await storage.getItem(key);
  return rawValue ? (JSON.parse(rawValue) as T) : fallback;
}

async function localLogin(email: string, password: string): Promise<Session | null> {
  const users = [...demoUsers, ...await readJson<typeof demoUsers>('app_users', [])];
  const match = users.find((user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password);
  return match ? { token: `mock-${match.id}`, userId: match.id, name: match.name, email: match.email, role: match.role } : null;
}

export async function login(email: string, password: string): Promise<Session | null> {
  const session = USE_MOCK
    ? await localLogin(email, password)
    : (await apiClient.post<Session>('/api/v1/auth/login', { email, password })).data;
  if (session) await storage.setItem('auth_token', JSON.stringify(session));
  return session;
}

export async function logout(): Promise<void> {
  await storage.deleteItem('auth_token');
}

async function localGetResults(): Promise<QuizResult[]> {
  return readJson('quiz_results', initialResults);
}

export async function getResults(): Promise<QuizResult[]> {
  if (USE_MOCK) return localGetResults();
  return (await apiClient.get<QuizResult[]>('/api/v1/results')).data;
}

async function localCreateResult(input: Omit<QuizResult, 'id' | 'completedAt'>): Promise<QuizResult> {
  const result: QuizResult = { ...input, id: `result-${Date.now()}`, completedAt: new Date().toISOString() };
  const existing = await localGetResults();
  await storage.setItem('quiz_results', JSON.stringify([result, ...existing]));
  return result;
}

export async function createResult(input: Omit<QuizResult, 'id' | 'completedAt'>): Promise<QuizResult> {
  if (USE_MOCK) return localCreateResult(input);
  return (await apiClient.post<QuizResult>('/api/v1/results', input)).data;
}
