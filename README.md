# DevTrack – Developer Project & Task Management System

A full-stack MERN application for organizing projects and tracking development tasks.

## Features
- JWT-based registration and login
- Protected dashboard
- Create, edit, delete projects
- Create, edit, delete tasks
- Task statuses: Pending, In Progress, Completed
- Search tasks and filter by status/project
- Dashboard statistics
- MongoDB persistence
- Input validation and centralized API error handling
- Responsive React interface

## Tech stack
- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JSON Web Tokens, bcryptjs

## Architecture
```text
devtrack-mern/
  server/
    src/
      config/       database connection
      middleware/   auth and error handling
      models/       User, Project, Task
      routes/       auth, projects, tasks
      utils/        async handler
      server.js
  client/
    src/
      components/   shared UI
      context/      authentication state
      pages/        login, register, dashboard, projects, tasks
      api.js
      App.jsx
      main.jsx
```

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas database
- npm

## Setup

### 1. Backend
```bash
cd server
cp .env.example .env
npm install
```
Edit `server/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.

Start the API:
```bash
npm run dev
```
API runs at `http://localhost:5000`. Health check: `GET /api/health`.

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Environment variables
See `server/.env.example`. Never commit `.env` or production secrets.

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user |
| GET/POST | `/api/projects` | List/create projects |
| PUT/DELETE | `/api/projects/:id` | Update/delete project |
| GET/POST | `/api/tasks` | List/create tasks |
| PUT/DELETE | `/api/tasks/:id` | Update/delete task |

All project/task endpoints require `Authorization: Bearer <token>`.

## Testing checklist
- [ ] Register with valid details; duplicate email is rejected.
- [ ] Login with correct and incorrect credentials.
- [ ] Unauthenticated API requests to protected routes return 401.
- [ ] Create, update and delete a project.
- [ ] Create, update status and delete a task.
- [ ] Search and status filter show the expected tasks.
- [ ] Refresh the browser and confirm data persists.
- [ ] Try invalid input and confirm a useful error is shown.

You can test endpoints with Postman or the included curl examples below.

### Example API checks
```bash
curl http://localhost:5000/api/health
```
For protected routes, add:
```bash
-H "Authorization: Bearer YOUR_TOKEN"
```

## Code0 AI development experience – complete this honestly
The assignment asks for 3–5 development activities using the Code0 VS Code extension. Record only activities you personally perform with Code0. Suggested log format:

| Activity | What I asked Code0 to help with | What I independently checked | Outcome |
|---|---|---|---|
| API structure | Ask Code0 to explain/review the Express route structure | Checked route methods, middleware order and response codes | Fill in after doing it |
| Database integration | Ask Code0 to review Mongoose models and connection handling | Started MongoDB and verified create/read operations | Fill in after doing it |
| React components | Ask Code0 to help develop/review task form and list components | Tested validation, loading and empty states in browser | Fill in after doing it |
| Authentication | Ask Code0 to review JWT middleware | Verified invalid/missing tokens are rejected | Fill in after doing it |
| Debugging/refactoring | Ask Code0 to diagnose a bug you actually encountered | Reproduced before/after and reran regression checks | Fill in after doing it |

**Important:** Do not claim these Code0 activities are completed until you have actually used the extension and verified the results. Keep a few screenshots or notes as evidence.

## Screenshots / demo
Add genuine screenshots after running the app:
- `docs/dashboard.png`
- `docs/tasks.png`
- `docs/projects.png`

Do not add placeholder screenshots or claim a deployment that does not exist.

## Known limitations / production hardening
- This is an internship-assignment starter, not a production-hardened SaaS.
- Tokens are stored in browser localStorage for simplicity; production apps should consider secure, httpOnly cookies and CSRF protections.
- Add rate limiting, email verification, password reset, audit logging and automated integration tests before production use.
- Task assignment is scoped to the signed-in user; team collaboration is not implemented.

## GitHub submission
1. Create a public repository named `devtrack-mern`.
2. Push this project, excluding `.env`, `node_modules`, and build output.
3. Add actual screenshots and complete the Code0 activity log.
4. Include your deployed demo URL only if you deploy and verify it.
