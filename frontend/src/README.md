
# DevTrack – Bug and Issue Tracking System

## Overview
DevTrack is a MERN-stack web application designed to help developers report, manage and track software bugs through a centralized dashboard.

## Features
- Create, view, update and delete bug reports.
- Set bug severity and priority.
- Track bug status: Open, In Progress and Resolved.
- Search bugs by title and description.
- Filter bugs by status and priority.
- Dashboard statistics.
- MongoDB database integration.
- API validation and centralized error handling.

## Technology Stack
- MongoDB Atlas
- Express.js
- React.js
- Node.js
- Axios
- JavaScript
- CSS
- Git and GitHub

## Application Architecture
React frontend communicates with REST APIs built using Express.js and Node.js. Mongoose manages database operations with MongoDB Atlas.

## Project Structure
- backend/
  - config/
  - controllers/
  - middleware/
  - models/
  - routes/
  - server.js
- frontend/
  - src/
- README.md

## Installation and Setup

### 1. Clone the repository
```bash
git clone https://github.com/SanikaTelalwar/DevTrack.git
cd DevTrack
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:
```bash
npm run dev
```

### 3. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the localhost URL shown by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check API |
| POST | /api/bugs | Create bug |
| GET | /api/bugs | Get all bugs |
| GET | /api/bugs/:id | Get one bug |
| PUT | /api/bugs/:id | Update bug |
| DELETE | /api/bugs/:id | Delete bug |

## Testing
The application supports testing of bug creation, retrieval, updates, deletion, filtering and status changes. Record the results of the workflows you actually verify.

## Screenshots
Add screenshots of the dashboard and bug management workflows.

## AI Development Experience – CodeZero
Document 3–5 actual CodeZero development activities here. For each activity, explain:
- Task performed.
- How CodeZero helped.
- What was independently verified.
- Final outcome.

Only include activities genuinely performed using CodeZero.
