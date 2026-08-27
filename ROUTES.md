# E2E Quiz App 3 — Screens & Navigation

## How to run
cd /home/hewlett/projects/frontendX_backend_merged/frontend_runs/run_45fd39fd_20260827_104642/project
npm install --legacy-peer-deps && npx expo start
# Press 'a' for Android, 'i' for iOS simulator, 'w' for web,
# or scan the QR code with the Expo Go app on a physical iOS/Android device.

## Screens
| Screen | File | Description |
|--------|------|-------------|
| Login | src/screens/LoginScreen.tsx | Authenticates a learner with demo credentials and validation feedback. |
| Home | src/screens/HomeScreen.tsx | Displays selectable five-question quiz categories. |
| Quiz | src/screens/QuizScreen.tsx | Presents one multiple-choice question at a time and persists the completed result. |
| Results | src/screens/ResultsScreen.tsx | Summarizes the score and offers retake, history, and home actions. |
| History | src/screens/HistoryScreen.tsx | Lists persisted quiz attempts from newest to oldest. |
| Profile | src/screens/ProfileScreen.tsx | Shows the saved session identity, preferences entry point, and confirms logout. |
| Settings | src/screens/SettingsScreen.tsx | Manages the persisted dark mode notification preference. |
| Leaderboard | src/screens/LeaderboardScreen.tsx | Ranks the five highest quiz scores. |
| Not Found | src/screens/NotFoundScreen.tsx | Provides a safe fallback back-navigation view. |

## Navigation map
- Login -> Home (successful credential submission resets to the authenticated tab navigator)
- Home -> Quiz (tap a quiz category)
- Home -> Leaderboard (tap the Leaderboard card)
- Quiz -> Results (finish the fifth answered question)
- Results -> Quiz (tap Retake quiz)
- Results -> History (tap View history)
- Results -> Home (tap Back to home)
- Home -> History (select the History bottom tab)
- Home -> Profile (select the Profile bottom tab)
- History -> Home or Profile (select a bottom tab)
- Profile -> Settings (tap Settings)
- Profile -> Login (confirm Log out)

## Shared components
- `src/components/HeaderBar.tsx` — centered title bar with an optional back control.
- `src/components/PrimaryButton.tsx` — primary and secondary press-feedback buttons.

## Design tokens
- primary
- primaryDark
- primaryLight
- accent
- background
- surface
- card
- border
- textPrimary
- textSecondary
- textDisabled
- textInverse
- success
- warning
- error
- info
- shadowColor
