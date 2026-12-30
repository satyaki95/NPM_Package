# Mongoose Express Example

A basic Express 5 application using Mongoose to connect to MongoDB and manage student records.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm
- A running MongoDB instance

## Installation

Install the dependencies:

```bash
npm install
```

## MongoDB configuration

The default database connection is configured in `src/config/db.config.js`:

```text
mongodb://localhost:27017/test8
```

Update `mongoDB_URI` to use a different local or remote MongoDB database.

## Running the application

Development mode with automatic restarts:

```bash
npm run dev
```

Production-style mode:

```bash
npm start
```

The server listens on port `3000`.

## Student model

Each student contains:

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

All student routes are prefixed with `/api`. Both `/api/student` and `/api/students` are supported.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/student` or `/api/students` | Get all students |
| `GET` | `/api/student/:id` or `/api/students/:id` | Get a student by ID |
| `POST` | `/api/student` or `/api/students` | Create a student |
| `PUT` | `/api/student/:id` or `/api/students/:id` | Update a student |
| `DELETE` | `/api/student/:id` or `/api/students/:id` | Delete a student |
| `GET` | `/api/student/search?age=20` or `/api/students/search?age=20` | Search for students by age |

Example create request:

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alex\",\"age\":20,\"grade\":\"A\"}"
```

Example response:

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Alex",
  "age": 20,
  "grade": "A",
  "__v": 0
}
```

## npm scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts `server.js` with Nodemon |
| `npm start` | Starts `server.js` with Node.js |
| `npm test` | Placeholder test command |

## Project structure

```text
mongoose/
├── node_modules/
├── src/
│   ├── config/
│   │   └── db.config.js
│   ├── controllers/
│   │   └── student.controller.js
│   ├── models/
│   │   └── student.model.js
│   └── routes/
│       └── student.route.js
├── package.json
├── package-lock.json
├── readme.md
└── server.js
```

## Dependencies

- [express](https://www.npmjs.com/package/express) `^5.3.0`
- [mongoose](https://www.npmjs.com/package/mongoose) `^9.14.1`
- [nodemon](https://www.npmjs.com/package/nodemon) `^3.1.15`