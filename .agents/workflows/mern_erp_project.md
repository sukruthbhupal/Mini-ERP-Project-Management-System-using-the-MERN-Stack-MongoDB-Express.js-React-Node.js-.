---
description: Scaffold a production‑ready MERN Mini ERP Project Management System
---
1. // turbo
   Run command: `npx -y create-vite@latest ./client --template react`
   (Creates a React + Vite app in `client/`)

2. Change directory to `client/` and install Tailwind CSS and required UI libraries:
   ```bash
   cd client
   npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
   npx tailwindcss init -p
   npm install axios react-router-dom@6 zustand socket.io-client react-beautiful-dnd chart.js react-chartjs-2
   ```

3. Replace the generated `tailwind.config.cjs` with a custom config that enables dark mode and defines the primary/secondary palette.

4. // turbo
   Run command: `mkdir -p ../server/src/{config,models,controllers,routes,middleware,utils}`

5. Initialize a Node.js backend:
   ```bash
   cd ../server
   npm init -y
   npm install express mongoose dotenv jsonwebtoken bcryptjs cors helmet morgan express-rate-limit socket.io joi
   npm install -D nodemon
   ```

6. Create `server/src/server.js` with Express server, MongoDB connection, CORS, Helmet, and Socket.io integration.

7. Scaffold Mongoose schemas for User, Project, Task, Comment (place in `server/src/models/`).

8. Scaffold route files (`auth.js`, `projects.js`, `tasks.js`, `comments.js`) and corresponding controller stubs.

9. Add middleware: `auth.js` (JWT verification) and `roleGuard.js`.

10. Add a basic error‑handling middleware (`errorHandler.js`).

11. Create a `docker-compose.yml` at the repo root to run Mongo, backend, and frontend containers.

12. Add a `.env.example` file with required variables.

13. Create a `README.md` with setup, dev, and production instructions.

14. Commit the initial scaffold to git (optional):
    ```bash
    git init
    git add .
    git commit -m "Initial MERN scaffold for Mini ERP"
    ```

15. Run the dev servers to verify:
    - Backend: `npm run dev` (using nodemon)
    - Frontend: `npm run dev` (Vite)
