# CompileCraft: The Grammar Gauntlet

An immersive, full-stack, terminal-themed quiz application designed for a Compiler Design class. Students join with their roll numbers, answer 60 multiple-choice questions, and witness immediate compiler checks as they progress through 5 key stages of the compilation pipeline: `LEX → PARSE → SEMANTIC → OPTIMIZE → CODEGEN`. Instructors have a secure dashboard to manage parameters, view attempts trace records, export CSV logs, and inspect class averages and topic difficulties.

---

## Technical Stack

- **Frontend**: React + Vite, Tailwind CSS v3, Framer Motion, Web Audio API sound synthesis.
- **Backend**: Node.js + Express, Prisma ORM, SQLite database.
- **Security**: JWT authorization for admin, express-rate-limit protection.

---

## Quick Start (Local Development)

### 1. Prerequisite Configuration

Ensure you have **Node.js** (v18+) and **npm** installed.

Configure your environment variables. In `CompileCraft/backend/.env`:
```env
DATABASE_URL="file:./dev.db"
PORT=5000
JWT_SECRET="compilecraft-gauntlet-2026-supersecret"
ADMIN_EMAIL="admin@compilecraft.edu"
ADMIN_PASSWORD="CompilerDesign2026"
```

### 2. Run the Backend Server

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Setup database schemas and seed questions:
   ```bash
   npx prisma db push
   node prisma/seed.js
   ```
3. Start the Express server:
   ```bash
   npm run dev
   ```
   The backend API is now running on [http://localhost:5000](http://localhost:5000).

### 3. Run the Frontend Client

1. Open a new terminal tab/window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The client application will run on [http://localhost:5173](http://localhost:5173).

---

## Admin Credentials & Toggles

### Initial Seeding Credentials:
- **Email**: `admin@compilecraft.edu`
- **Password**: `CompilerDesign2026`
*(These values can be customized in the backend `.env` file prior to seeding).*

### Administrative Access:
Open your browser and navigate to [http://localhost:5173/admin](http://localhost:5173/admin) (or click/navigate directly to `/admin/login`). Enter the admin credentials to open the **Control Center**.

### Instructor Controls:
- **Pipeline Gate**: Open/close the quiz to student submissions in real time.
- **Retake Toggles**: Enable or disable multiple student attempts from the same roll number.
- **Timer Limits**: Adjust the countdown limit per question (default: 30 seconds).
- **Shuffler Switches**: Enable/disable question-order scrambling and option-card scrambling.
- **Export Utility**: Download all grades directly as a CSV spreadsheet.

---

## Production Deployment Tips

1. **Deploy Backend**: 
   - Deploy `backend` to a host like Railway, Render, or Heroku.
   - Run `npx prisma db push` as part of your deployment build command.
   - Inject the environment variables (`PORT`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`) into the host dashboard.
2. **Deploy Frontend**:
   - Update `API_BASE` in `frontend/src/App.jsx` to reference your hosted backend API URL.
   - Build the frontend: `npm run build`
   - Deploy the generated `frontend/dist/` directory to static hosting platforms like Vercel, Netlify, or GitHub Pages.
