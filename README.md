## Appointment Manager

The Appointment Manager is a full‑stack web application built with Node.js (Express) on the backend and React (Vite) on the frontend. It provides secure user authentication and a dashboard for managing customer appointments with full CRUD functionality.
.

---

### Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started--prerequisites)
5. [Environment Variables](#environment-recommended)
6. [Running Locally](#install--run-locally)
7. [API Endpoints](#api-endpoints)
8. [Contributing](#contributing)
9. [License](#license)

---

### Screenshots

![Appointmet Page](./screenshots/screenshot_1.png)
![Admin Page](./screenshots/screenshot_2.png)
![Login Page](./screenshots/screenshot_3.png)

---

### Features

- User Authentication
- Database Interaction
- CRUD Operations
- Input Validation (Backend)
- Error Handling

---

### Tech Stack

- Backend: Node.js, Express, Sequelize, PostgreSQL
- Frontend: React (Vite), Axios for API requests
- Styling: CSS modules / Tailwind (optional)

---

### Future Enhancements

- Backend user authentication
- Password encryption

### Project Structure

Key folders/files:

- appointment-manager-api — Backend
  - `server.js`, `src/app.js`
  - `db.js` (DB config)
  - `src/controllers/` (cutomerController.js)
  - `src/routes/` (cutomerRoutes.js)
  - `src/models/` (Customer.js)
- appointment-client — React client
  - AxiosInstance.js
  - `src/components/` (UI components)

---

### Getting Started — Prerequisites

- Node.js (v18+ recommended)
- npm
- PostgreSQL

---

### Environment (recommended)

Create a `.env.development` file for the API with environment variables (example below).

.env.example:

```bash
# Backend
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your_db_password
DB_NAME=task-manager
JWT_SECRET=your_jwt_secret

# Frontend (if needed)
VITE_API_BASE_URL=http://localhost:5000
```

---

### Install & Run Locally

1. Clone the repo:

```bash
git clone https://github.com/jesselouiselat/appointment-manager.git
cd appointment-manager
```

2. Backend:

```bash
cd appointment-manager-api
npm install
npm run dev   # starts server with nodemon

```

3. Frontend:

```bash
cd ../appointment-manager-client
npm install
npm run dev   # starts Vite dev server (default port often 5173)
```

- API base URL used in client: `http://localhost:5000/` (see AxiosInstance.js)

---

### Contributing

- Please open issues for bugs/feature requests.
- For pull requests: fork, create a feature branch, add tests as needed, and submit a PR with a clear description.

---

### License

This project is open-sourced under the [MIT License](./LICENSE).

---
