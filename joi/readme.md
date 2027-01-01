# Joi Validation with Express and MongoDB

A REST API example that uses [Joi](https://joi.dev/) to validate student data before saving records to MongoDB with Mongoose.

## Features

- Express 5 REST API
- MongoDB connection with Mongoose
- Joi request-body validation
- Multiple validation errors returned at once
- Unknown request fields removed before processing
- Custom validation messages

## Requirements

- Node.js
- MongoDB
- npm

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/your_database_name
```

## Run the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The API starts at `http://localhost:3000` by default.

## API Endpoints

### Create a Student

```http
POST /api/students
Content-Type: application/json
```

Request body:

```json
{
  "name": "Satyaki",
  "email": "satyaki@example.com",
  "phone": 9876543210,
  "city": "Kolkata"
}
```

Success response:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Satyaki",
    "email": "satyaki@example.com",
    "phone": 9876543210,
    "city": "Kolkata",
    "createdAt": "...",
    "updatedAt": "...",
    "__v": 0
  }
}
```

### Get All Students

```http
GET /api/students
```

Success response:

```json
{
  "success": true,
  "data": []
}
```

## Validation Rules

| Field | Rules |
| --- | --- |
| `name` | Required string, 3-50 characters |
| `email` | Required valid email ending with an allowed TLD: `com`, `net`, or `in` |
| `phone` | Required number |
| `city` | Required string |

When validation fails, the API returns HTTP `400` with all validation errors:

```json
{
  "success": false,
  "errors": [
    {
      "field": "name",
      "message": "Name is required"
    }
  ]
}
```

## Project Structure

```text
joi/
├── src/
│   ├── config/
│   │   └── db.config.js
│   ├── controllers/
│   │   └── student.controller.js
│   ├── models/
│   │   └── student.model.js
│   ├── routes/
│   │   └── student.route.js
│   └── validation/
│       ├── index.validate.js
│       └── student.validate.js
├── .env
├── package.json
├── readme.md
└── server.js
```