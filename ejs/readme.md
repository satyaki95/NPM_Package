# EJS Student Manager

An Express, EJS, and MongoDB student directory styled with Bootstrap 5.

The browser UI uses server-rendered HTML and native form requests. It does not use JavaScript or `fetch`.

## Requirements

- Node.js
- MongoDB

## Setup

1. Install dependencies with `npm install`.
2. Set `PORT` and `MONGO_URI` in the project `.env` file.
3. Start the app with `npm run dev`.
4. Open `http://localhost:<PORT>/api/ui` in a browser.

Example `.env`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/student_db
```

## Browser UI

| Method | URL                           | Action                  |
| ------ | ----------------------------- | ----------------------- |
| `GET`  | `/api/ui`                     | Display all students    |
| `GET`  | `/api/ui/search?name=<name>`  | Search students by name |
| `POST` | `/api/students/ui/create`     | Create a student        |
| `POST` | `/api/students/ui/:id/update` | Update a student        |
| `POST` | `/api/students/ui/:id/delete` | Delete a student        |

Create, update, and delete forms submit standard HTML form data. Successful actions redirect back to `/api/ui`.

## JSON API

| Method   | URL                          | Action           |
| -------- | ---------------------------- | ---------------- |
| `GET`    | `/api/students`              | List students    |
| `GET`    | `/api/students/:id`          | Get a student    |
| `POST`   | `/api/students`              | Create a student |
| `PUT`    | `/api/students/:id`          | Update a student |
| `DELETE` | `/api/students/:id`          | Delete a student |
| `GET`    | `/api/students/search/:name` | Search by name   |
