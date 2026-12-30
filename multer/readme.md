# Multer Express and Mongoose Example

An Express 5 application that stores student records in MongoDB and accepts image uploads with Multer.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm
- A running MongoDB instance

## Installation

Navigate to the project directory and install the dependencies:

```bash
cd multer
npm install
```

## Environment configuration

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/test11
```

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Port used by the Express server | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/test11` |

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

The server uses the port from `PORT` in `.env`. For example, with `PORT=5000`, the API base URL is `http://localhost:5000/api`.

Uploaded images are served from `http://localhost:5000/uploads/<filename>`.

## Student model

| Field | Type | Required |
| --- | --- | --- |
| `name` | String | Yes |
| `age` | Number | Yes |
| `email` | String | Yes and unique |
| `image` | String | No |

Example document:

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Alex",
  "age": 20,
  "email": "alex@example.com",
  "image": "uploads/alex-jpg-1730000000000.jpeg",
  "createdAt": "2026-12-30T10:00:00.000Z",
  "updatedAt": "2026-12-30T10:00:00.000Z"
}
```

## Image uploads

The upload field name is `image`. Multer accepts these image types:

- PNG
- JPEG/JPG
- GIF
- WEBP

Files are stored in `uploads/`. Multer replaces spaces in the original filename with hyphens and adds a timestamp to the generated filename.

## API routes

All data routes are prefixed with `/api`.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/students` | Get all students |
| `GET` | `/api/students/:id` | Get a student by ID |
| `POST` | `/api/students` | Create a student with an optional image |
| `PUT` | `/api/students/:id` | Update a student and optionally replace its image |
| `DELETE` | `/api/students/:id` | Delete a student |
| `GET` | `/api/students/search?name=alex` | Search students by name |
| `GET` | `/uploads/:filename` | View an uploaded image |

Create a student with an image:

```bash
curl -X POST http://localhost:5000/api/students \
  -F "name=Alex" \
  -F "age=20" \
  -F "email=alex@example.com" \
  -F "image=@./alex.jpg"
```

Create a student without an image:

```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alex\",\"age\":20,\"email\":\"alex@example.com\"}"
```

Get all students:

```bash
curl http://localhost:5000/api/students
```

Search by name:

```bash
curl "http://localhost:5000/api/students/search?name=alex"
```

Update a student's image:

```bash
curl -X PUT http://localhost:5000/api/students/<student-id> \
  -F "name=Alex Smith" \
  -F "age=21" \
  -F "email=alex@example.com" \
  -F "image=@./alex-new.jpg"
```

Delete a student:

```bash
curl -X DELETE http://localhost:5000/api/students/<student-id>
```

## npm scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts `server.js` with Nodemon |
| `npm start` | Starts `server.js` with Node.js |
| `npm test` | Placeholder test command |

## Project structure

```text
multer/
├── src/
│   ├── config/
│   │   └── db.config.js
│   ├── controllers/
│   │   └── student.controller.js
│   ├── models/
│   │   └── student.model.js
│   ├── routes/
│   │   └── student.route.js
│   └── utils/
│       └── multer.util.js
├── uploads/
├── .env
├── package.json
├── package-lock.json
├── redme.md
└── server.js
```

## Dependencies

- [dotenv](https://www.npmjs.com/package/dotenv) `^18.0.10`
- [express](https://www.npmjs.com/package/express) `^5.3.0`
- [mongoose](https://www.npmjs.com/package/mongoose) `^9.14.1`
- [multer](https://www.npmjs.com/package/multer) `^2.5.0`
- [nodemon](https://www.npmjs.com/package/nodemon) `^3.1.15`