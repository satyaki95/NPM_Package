# Cloudnary Student API

A small REST API built with Express, MongoDB, Multer, and Cloudinary. It accepts a student profile image, uploads the image to Cloudinary, stores the resulting image URL and public ID in MongoDB, and exposes endpoints for creating and listing students.

## Features

- Create a student with a name, email, age, and profile image
- Upload images to the `students` Cloudinary folder
- Store image metadata in MongoDB
- Validate uploaded image types and file size
- List all saved students

## Requirements

- Node.js
- MongoDB
- A Cloudinary account

## Installation

```bash
cd cloudnary
npm install
```

## Environment Variables

Create a `.env` file in the `cloudnary` directory:

```env
PORT=3005
MONGO_URI=mongodb://localhost:27017/test12

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Do not commit real Cloudinary credentials or MongoDB connection strings.

## Run the API

Development mode:

```bash
npm run dev
```

Production-style mode:

```bash
npm start
```

The API will be available at `http://localhost:3005` unless `PORT` is changed.

## API Endpoints

### Create a student

```http
POST /api/students
Content-Type: multipart/form-data
```

| Field | Type | Required |
| --- | --- | --- |
| `name` | text | Yes |
| `email` | text | Yes |
| `age` | number | Yes |
| `image` | file | Yes |

Example with cURL:

```bash
curl -X POST http://localhost:3005/api/students \
  -F "name=Jane Doe" \
  -F "email=jane@example.com" \
  -F "age=21" \
  -F "image=@./profile.jpg"
```

Success response:

```json
{
  "_id": "65c123...",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 21,
  "image": {
    "url": "https://res.cloudinary.com/.../image/upload/.../profile.jpg",
    "public_id": "students/..."
  },
  "createdAt": "2027-01-02T15:26:48.672Z",
  "updatedAt": "2027-01-02T15:26:48.672Z"
}
```

### List students

```http
GET /api/students
```

Example:

```bash
curl http://localhost:3005/api/students
```

## Upload Restrictions

- Accepted MIME types: JPEG, PNG, WebP, and GIF
- Maximum file size: 5 MB
- Uploaded files are stored in memory before being streamed to Cloudinary
- Cloudinary folder: `students`

## Project Structure

```text
cloudnary/
├── config/
│   ├── cloudinary.config.js
│   └── db.config.js
├── controllers/
│   └── student.controller.js
├── middleware/
│   └── multer.middleware.js
├── models/
│   └── student.model.js
├── routes/
│   └── student.route.js
├── utils/
│   └── cloudinary.uploadFile.js
├── server.js
└── package.json
```