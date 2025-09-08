# Movie Management API  — Full Project

This repository contains a full **Movie Management** project:
- Backend: Node.js + Express + MongoDB (mongoose) + Swagger (OpenAPI) + Jest tests
- Frontend: Minimal React app that calls backend APIs
- Docker: Dockerfiles and docker-compose to run services including a MongoDB service

## Tech stack Used
- Node.js, Express
- MongoDB (mongoose)
- React (CRA)
- Joi for validation
- Swagger (swagger-jsdoc + swagger-ui-express)
- Jest + Supertest (unit tests, with service mocked)
- Docker & docker-compose



## Project structure
```
movie-management-mongo/
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   ├── Dockerfile
│   └── src/
│       ├── controllers/
│       ├── dao/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── validators/
├── frontend/
│   ├── package.json
│   └── src/
├── docker-compose.yml
└── README.md
```

## How to run (locally, without Docker)
### Backend
1. Install dependencies:
```bash
cd backend
npm install
cp .env.example .env
# Edit .env if you want to use a remote MongoDB URI
```
2. Start MongoDB (locally) or use a hosted MongoDB Atlas. Example local start (if `mongod` is available):
```bash
mongod --dbpath ./data/db --bind_ip 127.0.0.1
```
3. Start backend:
```bash
npm run dev
# Server will be at http://localhost:3001
# Swagger UI: http://localhost:3001/api-docs
```

### Frontend
```bash
cd frontend
npm install
npm start
# Open http://localhost:3000
```

## How to run with Docker (recommended, single command)
Make sure Docker and docker-compose are installed.

From repository root:
```bash
docker-compose up --build
```
- Backend: http://localhost:3001
- Frontend: http://localhost:3000
- Swagger: http://localhost:3001/api-docs

## Tests
Tests are inside `backend/tests`. They mock the service layer to avoid needing a running MongoDB.
Run:
```bash
cd backend
npm install
npm test
```

## API endpoints
- `GET /movies` — List movies (supports `page` and `pageSize` query params)
- `GET /movies/{id}` — Get movie by ID
- `POST /movies` — Create a new movie (JSON body)
- `PUT /movies/{id}` — Update existing movie
- `DELETE /movies/{id}` — Delete movie by ID
- Swagger UI: `/api-docs`

## Notes
- Validation is performed with Joi. `title` is required; `rating` between 1 and 10.
- Service/DAO/controller separation is maintained.
- For production, use a managed MongoDB and secure environment variables.


