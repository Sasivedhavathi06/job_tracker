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
- Not yet tested end to end with a live database
- No user login, so everyone shares one list
- No pagination
- No automated API or UI tests

## AI development experience
The initial code was generated with Claude (AI assistant).

### Planned Code0 tasks
| Task | Purpose | How it will be verified | Status |
|---|---|---|---|
| Explain the API routes | Understand each endpoint | Compare with the code | Not done yet |
| Add a test for long notes | Improve validation testing | Run `npm test` | Not done yet |
| Debug the MongoDB connection error | Fix ECONNREFUSED | Start the backend | Not done yet |
