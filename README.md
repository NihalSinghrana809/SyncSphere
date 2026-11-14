# SyncSphere

**A Fitness focused platform for athletes to manage their profiles and share their progress.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)

---

## Features

- Account registration and login with authenticated sessions
- Athlete dashboard and editable profile details
- Public profile pages
- Responsive interface built with React and Tailwind CSS

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Tailwind CSS |
| State and data | Redux Toolkit, Zustand, TanStack Query |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens and bcrypt |

## Getting started

### Prerequisites

- Node.js (20 or later recommended) and npm
- A MongoDB database, local or hosted

### 1. Configure the API

```bash
cd server
npm install
```

Create `server/.env` with the following values:

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/syncsphere
JWT_SECRET=replace-with-a-long-random-secret
```

Set `MONGODB_URI` to your own MongoDB connection string. Keep `.env` files and production secrets out of version control.

Start the API in development mode:

```bash
npm run dev
```

The API listens on port `3000` by default. Its health endpoint is `http://localhost:3000/`.

### 2. Configure and run the frontend

In another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). The Vite development server proxies `/api` requests to `http://localhost:3000`.

To use a different API origin, create `client/.env` and set:

```dotenv
VITE_API_URL=http://localhost:3000
```

## Available scripts

Run these commands from the corresponding directory:

| Directory | Command | Description |
| --- | --- | --- |
| `client` | `npm run dev` | Start the Vite development server |
| `client` | `npm run build` | Type-check and create a production build in `client/dist` |
| `client` | `npm run lint` | Run ESLint |
| `client` | `npm run preview` | Preview the production build locally |
| `server` | `npm run dev` | Start the API with automatic reload |

Registration expects `username`, `email`, and `password`. Login expects `email` and `password`. Passwords must be at least eight characters long, and usernames must be between 3 and 30 characters.

## Project structure

```text
SyncSphere/
├── client/
│   └── src/
│       ├── api/           # Profile API functions
│       ├── components/    # Authentication, dashboard, and profile UI
│       ├── features/      # Authentication and UI state
│       ├── hooks/         # Application and profile hooks
│       ├── pages/         # Login, signup, dashboard, and profile pages
│       └── routes/        # Frontend route definitions
├── server/
│   ├── index.ts           # Express application entry point
│   └── src/
│       ├── config/        # Database connection
│       ├── controllers/   # HTTP handlers
│       ├── middleware/    # Authentication middleware
│       ├── models/        # Mongoose models
│       ├── routes/        # API route definitions
│       └── services/      # Authentication and user services
├── LICENSE
└── README.md
```

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE) for details.
