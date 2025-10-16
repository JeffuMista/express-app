# Express MongoDB Student API

Small Express.js CRUD API for student records using MongoDB and Mongoose.

## Contents

- server.js
- config/db.js
- models/student.js
- routes/studentRoutes.js
- package.json
- .env (not committed)
- .gitignore

(If some files above are missing in your workspace, create them as needed. This README documents the expected layout.)

## Quick overview

- Entry point: `server.js`
- DB connector: `config/db.js` (exports `connectDB`)
- Model: `models/student.js` (`Student` schema)
- Routes: `routes/studentRoutes.js` (`/students` endpoints)

## Requirements

- Node.js (v16+ recommended)
- MongoDB instance (local or Atlas)
- npm

## Environment

Create a `.env` file in the project root with at least:

- MONGODB_URI=mongodb+srv://... or mongodb://localhost:27017/yourdb
- PORT=5000 (optional — defaults to 5000 if not set)

## Install nd run the app

Install & run
Install dependencies:
npm install

## Start server:

Dev (recommended with nodemon if installed):
npm run dev
Direct:
node server.js
Server will log:
Server is running on http://localhost:{PORT}

## API endpoints

Base URL: http://localhost:{PORT}

GET /students

Get all students
POST /students

Create student
JSON body example:
{
"name": "Alice",
"email": "alice@example.com",
"age": 20,
"year": 2
}

## Common issues & troubleshooting

- PORT not picked from .env: move dotenv.config() before reading process.env in server.js.
- DB connection failure: verify MONGODB_URI and network access (firewall, Atlas IP whitelist).
- Duplicate email errors: email set to unique in schema — remove duplicates or change unique constraint.
- Validation errors: check Mongoose schema validators.

## Testing

- Use curl, httpie, Postman or REST client in VS Code to test endpoints.
- Example create:
  curl -X POST http://localhost:5000/students -H "Content-Type: application/json" -d '{"name":"Bob","email":"bob@example.com","age":21,"year":3}'
