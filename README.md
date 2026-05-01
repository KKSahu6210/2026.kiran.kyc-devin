# Calculator App

A full-stack calculator application built with React (frontend) and Java Spring Boot (backend).

## Tech Stack

- **Frontend:** React 18, Axios
- **Backend:** Java 17, Spring Boot 3.2, Maven

## Project Structure

```
├── backend/          # Spring Boot REST API
│   └── src/
│       ├── main/     # Application source code
│       └── test/     # JUnit 5 tests
├── frontend/         # React application
│   └── src/
│       ├── components/   # Calculator UI components
│       ├── services/     # API service layer
│       └── ...
└── README.md
```

## How to Run

### Backend

```bash
cd backend
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

**API Endpoint:**

```
GET /api/calculate?a={a}&b={b}&operation={operation}
```

Supported operations: `add`, `subtract`, `multiply`, `divide`

### Frontend

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`.

## How to Run Tests

### Backend Tests

```bash
cd backend
mvn test
```

### Frontend Tests

```bash
cd frontend
npm install
npm test
```
