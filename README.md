# Job Application Tracker
A MERN app that helps students keep track of the jobs they have applied for.

## Features
- Add, view, edit and delete applications
- Filter by status and search by company or role
- Validation on the client and server, with clear error messages

## Technologies
MongoDB, Mongoose, Express 5, React 18, Node.js, Vite

## Architecture
React (client) -> REST API (Express) -> MongoDB

- `server/src/models` database schema
- `server/src/routes` API endpoints
- `client/src` UI components and API calls

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications?status=&search= | List |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Needs Node.js 20+ and MongoDB (local or Atlas).

Terminal 1:

    cd server
    npm install
    cp .env.example .env    # set MONGO_URI
    npm run dev

Terminal 2:

    cd client
    npm install
    npm run dev

Open http://localhost:5173. Run model tests with `npm test` inside `server`.

## Known limitations
- No login, so everyone shares one list
- No pagination
- Automated tests cover model validation only

## Screenshots
_Add after running the app._

## AI development experience
The initial code was generated with Claude (AI assistant).

_Add 3-5 tasks you actually did with Code0: how it helped, what you verified, the outcome._
