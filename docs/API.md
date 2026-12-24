# StudyTrack API

The Express service exposes JSON endpoints under `/api`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/health` | Check service status |
| GET | `/tasks` | List tasks |
| POST | `/tasks` | Create a task with `title` and `subject` |
| PATCH | `/tasks/:id` | Update `done` or task fields |
| DELETE | `/tasks/:id` | Remove a task |
