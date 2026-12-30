# NPM Package Practice

This repository contains small Node.js and npm package examples.

## Projects

### Express

A minimal Express 5 application that responds with `Hello World!` at the root route.

Location: [`express/`](./express/)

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

## Project structure

```text
Npm_Package/
├── express/
│   ├── node_modules/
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