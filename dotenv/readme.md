# Dotenv Express and Mongoose Example

An Express 5 application that uses environment variables to configure the server port and MongoDB connection. It provides CRUD and search routes for student records.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm
- A running MongoDB instance

## Installation

Install the project dependencies:

```bash
npm install
```

## Environment configuration

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/test8
```

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Port used by the Express server | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/test8` |

Do not commit real credentials or secrets. Keep `.env` excluded through the repository `.gitignore`.

## Running the application

Development mode with automatic restarts:

```bash
npm run dev
```

Production-style mode:

```bash
npm start
```

The server uses the port from `PORT` in `.env`. For example, if `PORT=3000`, open [http://localhost:3000/api/student](http://localhost:3000/api/student).

## Student model

| Field | Type | Required |
| --- | --- | --- |
| `name` | String | Yes |
| `age` | Number | Yes |
| `grade` | String | Yes |

Example document:

```json
{
  "name": "Alex",
  "age": 20,
  "grade": "A"
}
```

## API routes

All routes are prefixed with `/api`.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/student` | Get all students |
| `GET` | `/api/student/:id` | Get a student by ID |
| `POST` | `/api/student` | Create a student |
| `PUT` | `/api/student/:id` | Update a student |
| `DELETE` | `/api/student/:id` | Delete a student |
| `GET` | `/api/student/search?age=20` | Search for students by age |

Create a student:

```bash
curl -X POST http://localhost:3000/api/student \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alex\",\"age\":20,\"grade\":\"A\"}"
```

Get all students:

```bash
curl http://localhost:3000/api/student
```

## npm scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts `server.js` with Nodemon |
| `npm start` | Starts `server.js` with Node.js |
| `npm test` | Placeholder test command |

## Project structure

```text
dotenv/
├── src/
│   ├── config/
│   │   └── db.config.js
│   ├── controllers/
│   │   └── student.controller.js
│   ├── models/
│   │   └── student.model.js
│   └── routes/
│       └── student.route.js
├── .env
├── package.json
├── package-lock.json
├── readme.md
└── server.js
```

## Dependencies

- [dotenv](https://www.npmjs.com/package/dotenv) `^18.0.10`
- [express](https://www.npmjs.com/package/express) `^5.3.0`
- [mongoose](https://www.npmjs.com/package/mongoose) `^9.14.1`
- [nodemon](https://www.npmjs.com/package/nodemon) `^3.1.15`