# StockAI Frontend

React Native application powered by Expo for AI-driven stock research and real-time visualization.

## Setup & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   Create a `.env` file in the root directory (refer to `.env` file setup):
   ```env
   EXPO_PUBLIC_API_URL="http://localhost:3000"
   ```

3. **Start Expo Server**:
   ```bash
   npm run start
   ```

4. **Launch Platform Clients**:
   - `npm run ios`: Launch the app in iOS simulator
   - `npm run android`: Launch the app in Android emulator
   - `npm run web`: Launch the app in a web browser

## Code Quality & Quality Assurance

- `npm run format`: Format code with Prettier
- `npm run lint`: Lint code with ESLint
- Pre-commit git hooks are configured using Husky to format and lint code automatically before each commit.
