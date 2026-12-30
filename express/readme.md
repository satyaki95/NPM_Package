# Express Hello World

A minimal [Express 5](https://expressjs.com/) application that serves a "Hello World!" response on the root route.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm

## Installation

Clone the project and install the dependencies:

```bash
npm install
```

## Running the application

Start the server with:

```bash
node server.js
```

The server listens on port `3000`. Open the following URL in a browser:

```text
http://localhost:3000/
```

You should see:

```text
Hello World!
```

To stop the server, press `Ctrl+C` in the terminal.

## Routes

| Method | Path | Response       |
| ------ | ---- | -------------- |
| `GET`  | `/`  | `Hello World!` |

## Project structure

```text
express/
├── node_modules/
├── package.json
├── package-lock.json
├── readme.md
└── server.js
```

## How it works

`server.js` imports Express, creates an application, and registers a route for `/`:

```js
const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
```

- `express()` creates the Express application.
- `app.get()` handles HTTP `GET` requests for the `/` path.
- `res.send()` sends a plain-text response to the client.
- `app.listen()` starts the server on port `3000`.

## Dependencies

- [express](https://www.npmjs.com/package/express) `^5.3.0`
