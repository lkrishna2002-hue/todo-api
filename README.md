# 📝 Todo API (Dockerized) — Node.js + Express + MongoDB

A simple REST API for managing Todo items.  
This project demonstrates containerization, service orchestration with Docker Compose, and proper DevOps project structure.

---

## Features

- Create, Read, Update, Delete (CRUD) Todos  
- MongoDB database with persistent volumes  
- Dockerized Node.js API + MongoDB stack  
- Environment variable-based configuration  
- Clean folder structure  
- Fully reproducible using docker-compose  

---

## Project Architecture

+------------------+ +-------------------+
| todo-api | -----> | mongo database |
| (Node.js/Express)| | (MongoDB) |
+------------------+ +-------------------+
|
↓
http://localhost:3000


---

## Folder Structure



todo-api/
│
├── src/
│ ├── config/
│ │ └── db.js # MongoDB connection
│ ├── models/
│ │ └── todoModel.js # Mongoose schema
│ ├── routes/
│ │ └── todoRoutes.js # API routes
│ └── server.js # Server entry point
│
├── Dockerfile # Docker build instructions
├── docker-compose.yml # API + MongoDB services
├── .env # Environment variables (local)
├── .env.example # Template env file
├── .dockerignore # Excluded files from Docker
├── package.json # Dependencies + scripts
└── README.md # Documentation


---

## Environment Variables

Your `.env.example` contains:

```env
PORT=3000
MONGO_URI=mongodb://mongo:27017/todos_db


Create your actual .env from the template:

cp .env.example .env


Docker will use the hostname mongo for internal networking.

 How to Run the Application
1️ Clone the repository
git clone <your-repository-url>
cd todo-api

2️ Build and run using Docker Compose
docker-compose build
docker-compose up

3️ Test API is running

Open browser or curl:

http://localhost:3000


Expected output:

Todo API is running

 API Endpoints (with Examples)
 1. Create Todo
curl -X POST http://localhost:3000/api/todos \
     -H "Content-Type: application/json" \
     -d '{"title":"Learn Docker"}'

 2. Get All Todos
curl http://localhost:3000/api/todos

 3. Get Todo by ID
curl http://localhost:3000/api/todos/<id>

 4. Update Todo
curl -X PUT http://localhost:3000/api/todos/<id> \
     -H "Content-Type: application/json" \
     -d '{"title":"Updated Todo","completed":true}'

 5. Delete Todo
curl -X DELETE http://localhost:3000/api/todos/<id>

 Common Docker Commands
Start services
docker-compose up

Run in background
docker-compose up -d

Stop all services
docker-compose down

Check running containers
docker ps

View logs
docker logs todo-api
docker logs todo-mongo

 How to Verify Everything Works

Run:

docker-compose up


Open:

http://localhost:3000


Use curl/Postman:

Create a todo

Get todos

Update todo

Delete todo

Restart Docker:

docker-compose down
docker-compose up


Verify todos are still saved → means Mongo volume works.