# NPM Package Practice

This repository contains small Node.js and npm package examples.

## Projects

### Express

A minimal Express 5 application that responds with `Hello World!` at the root route.

Location: [`express/`](./express/)

### Nodemon

A minimal Express 5 application configured with Nodemon to automatically restart the server when files change.

Location: [`nodemon/`](./nodemon/)

### Mongoose

An Express 5 application with Mongoose and MongoDB CRUD routes for student records.

Location: [`mongoose/`](./mongoose/)

### Dotenv

An Express 5 and Mongoose application that loads the server port and MongoDB connection from environment variables.

Location: [`dotenv/`](./dotenv/)

### Multer

An Express 5 and Mongoose application that supports student CRUD operations and image uploads with Multer.

Location: [`multer/`](./multer/)

### EJS

An Express 5, EJS, and Mongoose student manager with server-rendered pages and student CRUD routes.

Location: [`ejs/`](./ejs/)

### Joi

An Express 5 and Mongoose REST API that validates student request data with Joi before database operations.

Location: [`joi/`](./joi/)

### Cloudinary

An Express 5 and Mongoose API that accepts image uploads with Multer and streams them to Cloudinary with Streamifier.

Location: [`cloudinary/`](./cloudnary/)

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm

## Getting started

Navigate to the Express project:

```bash
cd express
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

Open [http://localhost:3000/](http://localhost:3000/) in a browser.

For the Nodemon project, run `npm run dev` instead of starting it directly:

```bash
cd nodemon
npm install
npm run dev
```

For the Mongoose project, start MongoDB first and then run:

```bash
cd mongoose
npm install
npm run dev
```

For the Dotenv project, create a `.env` file with `PORT` and `MONGODB_URI`, then run:

```bash
cd dotenv
npm install
npm run dev
```

For the Multer project, create a `.env` file with `PORT` and `MONGO_URI`, then run:

```bash
cd multer
npm install
npm run dev
```

For the EJS project, create a `.env` file with `PORT` and `MONGO_URI`, then run:

```bash
cd ejs
npm install
npm run dev
```

Open `http://localhost:3000/api/ui` when the EJS app uses the example port.

For the Joi project, create a `.env` file with `PORT` and `MONGO_URI`, then run:

```bash
cd joi
npm install
npm run dev
```

For the Cloudinary project, create a `.env` file with `PORT`, `MONGO_URI`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`, then run:

```bash
cd cloudinary
npm install
npm run dev
```

The Multer API supports student CRUD operations and image uploads. Create or update a student with the multipart form field `image`:

```bash
curl -X POST http://localhost:5000/api/students \
  -F "name=Alex" \
  -F "age=20" \
  -F "email=alex@example.com" \
  -F "image=@./alex.jpg"
```

Uploaded files are available under `/uploads`, for example:

```text
http://localhost:5000/uploads/alex-jpg-1730000000000.jpeg
```

The Cloudinary API uploads student images to the `students` folder in Cloudinary:

```bash
curl -X POST http://localhost:3005/api/students \
  -F "name=Alex" \
  -F "age=20" \
  -F "email=alex@example.com" \
  -F "image=@./alex.jpg"
```

The Cloudinary project uses Multer memory storage, converts the uploaded buffer to a readable stream with Streamifier, and sends it to Cloudinary.

## Project structure

```text
Npm_Package/
├── express/
│   ├── node_modules/
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── nodemon/
│   ├── node_modules/
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── mongoose/
│   ├── node_modules/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── dotenv/
│   ├── node_modules/
│   ├── src/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── ejs/
│   ├── node_modules/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── multer/
│   ├── node_modules/
│   ├── src/
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── joi/
│   ├── node_modules/
│   ├── src/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── cloudinary/
│   ├── node_modules/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── readme.md
│   └── server.js
├── .gitignore
└── readme.md
```

## Notes

- `node_modules/`, `dist/`, `coverage/`, environment files, and operating-system files are ignored by Git.
- Keep package-specific setup and usage instructions in the README inside each project directory.
