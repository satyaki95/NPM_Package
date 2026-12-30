# EJS Student Manager

An Express and MongoDB student directory with separate EJS pages styled with Bootstrap 5. Browser forms use native GET and POST requests; the same predefined `/api/students` routes continue to serve JSON to API clients.

## Setup

1. Install dependencies with `npm install`.
2. Set `PORT` and `MONGO_URI` in the project `.env` file.
3. Start the app with `npm run dev`.
4. Open `http://localhost:<PORT>/api/students` in a browser.

## Browser pages and forms

Browser page requests should accept HTML (as normal browser navigation does).

| Method | URL | Page or action |
| --- | --- | --- |
| `GET` | `/api/students` | Student directory |
| `GET` | `/api/students?name=<name>` | Search the directory |
| `GET` | `/api/students?new=1` | Add student form |
| `GET` | `/api/students/:id` | Student details |
| `GET` | `/api/students/:id?edit=1` | Edit student form |
| `POST` | `/api/students` | Create student |
| `POST` | `/api/students` with `action=update` and `id` | Update student |
| `POST` | `/api/students` with `action=delete` and `id` | Delete student |

Bootstrap CSS is loaded from jsDelivr. The EJS pages are in `views/` and use shared layout partials from `views/layout/`.

## JSON API

Requests that ask for JSON keep the existing API behavior:

| Method | URL | Action |
| --- | --- | --- |
| `GET` | `/api/students` | List students |
| `GET` | `/api/students/:id` | Get a student |
| `POST` | `/api/students` | Create a student |
| `PUT` | `/api/students/:id` | Update a student |
| `DELETE` | `/api/students/:id` | Delete a student |
| `GET` | `/api/students/search/:name` | Search by name |