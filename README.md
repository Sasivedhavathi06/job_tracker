# job_tracker
# Job Application Tracker

## Description
A MERN stack app that helps job seekers keep all their applications in one place and follow the status of each one.

## Features and functionality
- Add, view, edit and delete job applications
- Track status: Applied, Interview, Offer, Rejected
- Search by company or role, and filter by status
- Input validation and clear error messages

## Technologies used
- Frontend: React 18, Vite, CSS
- Backend: Node.js, Express 5
- Database: MongoDB with Mongoose

## Application architecture
React client -> REST API (Express) -> MongoDB

- `server/src/models` - database schema
- `server/src/routes` - API endpoints
- `server/src/app.js` - middleware and error handling
- `client/src` - UI components and API calls

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications?status=&search= | List applications |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and installation
Requires Node.js 20+ and MongoDB (local, Docker or Atlas).

    cd server
    npm install
    cp .env.example .env    # Windows: copy .env.example .env
    cd ../client
    npm install

Set `MONGO_URI` in `server/.env`.

## Running the application
- Backend: `cd server` then `npm run dev`
- Frontend (second terminal): `cd client` then `npm run dev`
- Open http://localhost:5173

## Testing
Run `npm test` inside `server`. The tests cover model validation.

## Known limitations
- No user login, so everyone shares one list
- No pagination
- No automated API or UI tests

## Screenshots / demo
[Add screenshots or a video link]

## AI development experience
The initial code was generated with Claude (AI assistant).

[Describe how you used Code0]

### Tasks completed with Code0
| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| [Task 1] | | | |
| [Task 2] | | | |
| [Task 3] | | | |
