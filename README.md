# E2E Quiz App 3

QuizNova is a client-side quiz app where authenticated learners select a category, complete five multiple-choice questions, and retain completed scores in quiz history. It includes a persisted demo session and profile logout flow.

## Tech stack
React Native (Expo) + TypeScript, React Navigation, react-native-mmkv.

## Getting started
```
npm install --legacy-peer-deps
cp .env.example .env
npx expo start
```
Scan the QR code with Expo Go, or press w for the web preview.

## Environment variables
See .env.example. EXPO_PUBLIC_API_URL is optional — every entity runs on local mock data (USE_MOCK = true in src/data/store.ts) until it's set and each entity's flag is flipped to false.

## Project structure
- `src/api` — shared HTTP client ready for a future API.
- `src/components` — reusable header and button primitives.
- `src/data` — typed seed content and persistence-backed mock store.
- `src/navigation` — stack and tab navigators.
- `src/screens` — login, quiz, results, history, profile, and fallback screens.
- `src/storage` — platform-safe encrypted/native and web persistence wrapper.
- `src/theme` — color and spacing design tokens.
- `src/types` — shared entity and session definitions.
- `src/utils` — date display helper.
- `src/validation` — reusable credential validation.
