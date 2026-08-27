import { DemoUser, QuizCategory, QuizQuestion, QuizResult } from '../types';

export const demoUsers: DemoUser[] = [
  {
    id: 'user-demo',
    name: 'Alex Morgan',
    email: 'alex@quiznova.app',
    password: 'password123',
    role: 'learner',
  },
];

export const quizCategories: QuizCategory[] = [
  { id: 'science', title: 'Science', description: 'Explore the world around you.', icon: 'flask', color: '#4F46E5' },
  { id: 'geography', title: 'Geography', description: 'Travel the map from your screen.', icon: 'globe', color: '#0284C7' },
  { id: 'technology', title: 'Technology', description: 'Test your digital know-how.', icon: 'bulb', color: '#7C3AED' },
  { id: 'movies', title: 'Movies', description: 'Celebrate iconic films and stories.', icon: 'film', color: '#DB2777' },
];

export const quizQuestions: QuizQuestion[] = [
  { id: 'science-1', categoryId: 'science', prompt: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Mercury'], correctOptionIndex: 1 },
  { id: 'science-2', categoryId: 'science', prompt: 'What gas do plants absorb from the atmosphere?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Helium'], correctOptionIndex: 2 },
  { id: 'science-3', categoryId: 'science', prompt: 'What is the center of an atom called?', options: ['Nucleus', 'Orbit', 'Electron', 'Molecule'], correctOptionIndex: 0 },
  { id: 'science-4', categoryId: 'science', prompt: 'Which organ pumps blood through the body?', options: ['Lung', 'Brain', 'Heart', 'Liver'], correctOptionIndex: 2 },
  { id: 'science-5', categoryId: 'science', prompt: 'Water freezes at which temperature in Celsius?', options: ['0°', '10°', '32°', '100°'], correctOptionIndex: 0 },
  { id: 'geography-1', categoryId: 'geography', prompt: 'Which is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'], correctOptionIndex: 2 },
  { id: 'geography-2', categoryId: 'geography', prompt: 'What is the capital of Japan?', options: ['Kyoto', 'Tokyo', 'Osaka', 'Sapporo'], correctOptionIndex: 1 },
  { id: 'geography-3', categoryId: 'geography', prompt: 'The Nile River flows into which sea?', options: ['Red Sea', 'Black Sea', 'Mediterranean Sea', 'Arabian Sea'], correctOptionIndex: 2 },
  { id: 'geography-4', categoryId: 'geography', prompt: 'Which continent contains the Sahara Desert?', options: ['Asia', 'Africa', 'Europe', 'Australia'], correctOptionIndex: 1 },
  { id: 'geography-5', categoryId: 'geography', prompt: 'Mount Everest is part of which mountain range?', options: ['Andes', 'Alps', 'Himalayas', 'Rockies'], correctOptionIndex: 2 },
  { id: 'technology-1', categoryId: 'technology', prompt: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Power Utility', 'Core Program Unit', 'Central Program User'], correctOptionIndex: 0 },
  { id: 'technology-2', categoryId: 'technology', prompt: 'Which language is commonly used for web page structure?', options: ['HTML', 'Python', 'SQL', 'Swift'], correctOptionIndex: 0 },
  { id: 'technology-3', categoryId: 'technology', prompt: 'What does Wi-Fi allow devices to do?', options: ['Print paper', 'Connect wirelessly', 'Charge faster', 'Store files'], correctOptionIndex: 1 },
  { id: 'technology-4', categoryId: 'technology', prompt: 'Which is a cloud storage service?', options: ['Bluetooth', 'Google Drive', 'Keyboard', 'USB cable'], correctOptionIndex: 1 },
  { id: 'technology-5', categoryId: 'technology', prompt: 'A password manager is used to?', options: ['Edit photos', 'Manage secure passwords', 'Play games', 'Clean hardware'], correctOptionIndex: 1 },
  { id: 'movies-1', categoryId: 'movies', prompt: 'Which film series features the character Harry Potter?', options: ['The Hobbit', 'Harry Potter', 'Star Wars', 'Jurassic Park'], correctOptionIndex: 1 },
  { id: 'movies-2', categoryId: 'movies', prompt: 'What is the term for a film’s written blueprint?', options: ['Screenplay', 'Trailer', 'Poster', 'Soundtrack'], correctOptionIndex: 0 },
  { id: 'movies-3', categoryId: 'movies', prompt: 'Who directs the actors and scenes of a film?', options: ['Producer', 'Director', 'Editor', 'Critic'], correctOptionIndex: 1 },
  { id: 'movies-4', categoryId: 'movies', prompt: 'Animation is created using a sequence of?', options: ['Still images', 'Novels', 'Radio shows', 'Tickets'], correctOptionIndex: 0 },
  { id: 'movies-5', categoryId: 'movies', prompt: 'Which award honors achievements in film?', options: ['Grammy', 'Oscar', 'Tony', 'Emmy'], correctOptionIndex: 1 },
];

export const initialResults: QuizResult[] = [
  { id: 'result-seed', categoryId: 'science', categoryTitle: 'Science', score: 4, totalQuestions: 5, completedAt: '2026-08-25T10:00:00.000Z' },
];
