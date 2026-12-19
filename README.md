# Task Manager (MERN + MUI)

A task manager with full CRUD, built with MongoDB, Express, React, Node.js and Material UI. Tasks can carry an optional PDF, and each task shows **In Progress**, **Achieved** or **Failed** depending on its deadline and status.

- **Live app:** https://vishwas-task-manager.netlify.app
- **API:** https://task-manager-tvyb.onrender.com (free Render instance: the first request after a while can take 30–50 s while it wakes up)

## Features

- Task list in a table: Title, Description, Deadline, Status and Actions
- Add Task button opens a modal for title, description, deadline and an optional PDF (sent as `FormData`)
- Edit, Delete and Mark as Done actions; download the linked PDF
- Form validation for the required fields (title, description, deadline)
- Deadline status: **In Progress** until the end of the deadline day, then **Achieved** if the task is DONE, otherwise **Failed**

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 19, MUI, Axios, React hooks |
| Backend | Node.js, Express, Mongoose, Multer |
| Database | MongoDB (Atlas in production) |
| Hosting | Netlify (frontend), Render (backend) |

## Folder structure

```
task-manager/
├── backend/
│   ├── config/          # port and MongoDB URL from environment variables
│   ├── controllers/     # request/response handling
│   ├── middlewares/     # PDF upload (multer) and error handler
│   ├── models/          # Task schema
│   ├── routes/          # /tasks routes
│   ├── services/        # database logic
│   └── index.js         # app entry point
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/  # AppBar, TaskTable, TaskModal, FileUpload, ...
│       ├── hooks/       # useTaskManager, useTask
│       ├── services/    # API calls (axios)
│       └── utils/       # dates, status logic, validation, FormData
├── netlify.toml         # Netlify build settings
└── render.yaml          # Render service settings
```

## Run it locally

**You need:** Node.js 18 or newer, npm, and MongoDB (running locally, or an Atlas connection string).

1. **Clone the repository**
   ```bash
   git clone https://github.com/VishwasNigam02/task-manager.git
   cd task-manager
   ```

2. **Start the backend** (runs on http://localhost:8082)
   ```bash
   cd backend
   npm install
   cp .env.example .env    # then edit MONGODB_URL if you are not using local MongoDB
   npm run dev             # or: npm start
   ```
   `.env` values:
   ```
   PORT=8082
   MONGODB_URL=mongodb://127.0.0.1:27017/task-manager
   ```

3. **Start the frontend** in a second terminal (runs on http://localhost:3000)
   ```bash
   cd frontend
   npm install
   echo "REACT_APP_API_URL=http://localhost:8082" > .env
   npm start
   ```
   Without `frontend/.env`, the app calls the deployed Render API instead of your local backend.

## API

Base URL: `/tasks`

| Method | Path | Description |
|---|---|---|
| GET | `/tasks` | List all tasks |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create a task (`multipart/form-data`: `title`, `description`, `deadline`, optional `file`) |
| PUT | `/tasks/:id` | Update a task (same fields as create) |
| PATCH | `/tasks/:id/done` | Mark a task as DONE |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/tasks/:id/file` | Download the task's PDF |

Uploads must be PDFs of up to 5 MB.

## Task schema

| Field | Type | Notes |
|---|---|---|
| `title` | String | required |
| `description` | String | required |
| `status` | `TODO` \| `DONE` | default `TODO` |
| `linkedFile` | Buffer + content type + file name | optional PDF |
| `createdOn` | Date | set automatically |
| `deadline` | Date | required |

## Deployment

- **Backend (Render):** root directory `backend`, build `npm install`, start `npm start`, environment variables `MONGODB_URL` and `NODE_VERSION=20`.
- **Frontend (Netlify):** settings come from `netlify.toml` (base `frontend`, command `npm run build`, publish `build`).
