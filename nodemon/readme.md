# Nodemon Express Example

A minimal Express 5 application that runs with Nodemon for automatic restarts during development.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm

## Installation

Install the project dependencies:

```bash
npm install
```

## Running the application

### Development mode

Start the server with Nodemon:

```bash
npm run dev
```

Nodemon watches the project files and restarts `server.js` when a change is detected.

### Production-style mode

Start the server directly with Node.js:

```bash
npm start
```

The server listens on port `3000`. Open [http://localhost:3000/](http://localhost:3000/) in a browser. The root route returns:

```text
Hello World!
```

Press `Ctrl+C` to stop the server.

## npm scripts

| Command       | Description                   |
| ------------- | ----------------------------- |
| `npm run dev` | Runs `server.js` with Nodemon |
| `npm start`   | Runs `server.js` with Node.js |
| `npm test`    | Placeholder test command      |

## Routes

| Method | Path | Response       |
| ------ | ---- | -------------- |
| `GET`  | `/`  | `Hello World!` |

## Project structure

```text
nodemon/
├── node_modules/
├── package.json
├── package-lock.json
├── readme.md
└── server.js
```

## How it works

`server.js` creates an Express application, registers the `/` route, and listens on port `3000`:

```js
const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => res.send("Hello World!"));
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
```

## Dependencies

- [express](https://www.npmjs.com/package/express) `^5.3.0`
- [nodemon](https://www.npmjs.com/package/nodemon) `^3.1.15`
