# Assignment 6 — Task Manager with Routing

A single-page Task Manager application built with **React Router v6** nested routes, dynamic URL parameters, and a basic protected route gate.

## Live Demo
- **Deployment:** https://debanjan-ti.github.io/assignment-06-task-manager/
- **Repository:** https://github.com/debanjan-ti/assignment-06-task-manager

> Uses `HashRouter` for seamless GitHub Pages routing and refresh support.

## Features
- **Pages & Routes**:
  - `/` — Dashboard with KPIs, completion progress, upcoming deadlines, and breakdowns
  - `/tasks` — Filterable task list (search, Priority, Category, Status)
  - `/tasks/add` — Add Task form (protected via `ProtectedRoute`, auto-picks Raised Date & Time)
  - `/tasks/completed` (and `/completed` redirect) — Completed (`Closed`) tasks archive
  - `/tasks/:id` — Dynamic Task Details page with inline editing, status switcher, and delete
  - `/access` — Basic demo route-protection lock/unlock gate
- Task fields: Header, Description, Priority (`High`/`Medium`/`Low`), Category (`Academic`, `Personal`, `Project`, `Work`, `Health`, `Finance`), auto Raised Date & Time, Due Date, Status (`Raised`/`Pending`/`Closed`)
- Persists tasks in `localStorage`

## Tech Stack
- React 18 + React Router v6
- Vite 6
- External CSS3

## Run Locally
```bash
npm install
npm run dev
```
