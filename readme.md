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
├── .gitignore
└── readme.md
```

## Notes

- `node_modules/`, `dist/`, `coverage/`, environment files, and operating-system files are ignored by Git.
- Keep package-specific setup and usage instructions in the README inside each project directory.