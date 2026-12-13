# Feelings, Named

An emotional awareness learning app built with React, Vite, Firebase Authentication, and Cloud Firestore — preserving the original sage green & cream design, six emotion categories, three lessons with quizzes, one-minute grounding exercises, and a private per-user journal.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your Firebase Web App credentials:
   ```bash
   cp .env.example .env
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Firebase Configuration

1. Create a project in [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create a **Firestore Database** and paste the rules from `firestore.rules` into **Firestore Database → Rules** so each user can only access their own `users/{uid}` data.
4. Register a Web App in **Project Settings → Your apps** and copy the `firebaseConfig` values into `.env` (`VITE_FIREBASE_*`).

## Deploying to Vercel

1. Push this project to GitHub/GitLab/Bitbucket (or run `vercel` CLI).
2. Import the repository in [Vercel](https://vercel.com/).
3. Add all `VITE_FIREBASE_*` environment variables in **Vercel Project Settings → Environment Variables**.
4. Add your Vercel domain (e.g. `your-app.vercel.app`) to **Firebase Console → Authentication → Settings → Authorized domains**.
5. Deploy — `vercel.json` is already configured for Vite SPA routing.
