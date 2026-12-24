# StudyTrack — MERN Stack Semester 3 Project

StudyTrack is a simple study-task dashboard created for FSD training. Students can add tasks, mark them complete, filter the plan, and delete tasks.

## Tech stack

- MongoDB + Mongoose data model
- Express.js REST API
- React.js + Vite frontend
- Node.js server

The API automatically uses a small in-memory demo dataset when MongoDB is not available, so the project can be demonstrated locally without extra setup.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Live deployment

Live link: https://sem3project-rust.vercel.app

For deployment, host the frontend on Vercel and the Express API on Render/Railway, then set `VITE_API_URL` in the frontend environment. Add the final URL above before submitting for evaluation.

## Project structure

```text
client/          React + Vite frontend
server/index.js  Express API and Mongoose model
```

## API routes

`GET /api/health`, `GET /api/tasks`, `POST /api/tasks`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`

## Learning outcomes

This project demonstrates component-based React UI, REST API design, Express middleware, Mongoose schemas, client-side persistence, responsive CSS, and production deployment.
