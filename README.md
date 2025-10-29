# 🧠 Task Manager REST API

A simple **Task Management REST API** built using **Node.js** and **Express**.  
This API allows users to create, view, update, and delete tasks — with validation, error handling, middleware, and data persistence using a JSON file.

---

## 🚀 Features

✅ Create, Read, Update, Delete (CRUD) operations for tasks  
✅ Middleware for request logging and input validation  
✅ Error handling with meaningful HTTP status codes  
✅ In-memory + file-based persistence (`tasks.json`)  
✅ Optional filtering (by status) and sorting (by date)  
✅ Tested via Postman with clear response formats

---

## 🧩 Tech Stack

- **Node.js**
- **Express.js**
- **File System (fs)** for simple persistence
- **Nodemon** for auto-reloading during development
- **Postman** for API testing

---

## 🗂️ Project Structure

task-manager/
├── index.js # Entry point of the application
├── package.json # Project metadata & dependencies
├── tasks.json # Data persistence file
│
├── routes/
│ └── tasks.js # Defines all task-related routes
│
├── middleware/
│ ├── logger.js # Logs HTTP method, URL, timestamp
│ └── validateTask.js # Validates input for POST & PUT
│
├── utils/
│ └── taskStore.js # Handles reading/writing to tasks.json
│
├── .gitignore # Files/folders ignored by Git
└── README.md # This documentation

yaml
Copy code

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/task-manager.git
cd task-manager
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Run the server
For auto-restart during development:

bash
Copy code
npm start
Or run manually:

bash
Copy code
npm run start:node
By default, the server runs at 👉 http://localhost:3000

📘 API Endpoints
➕ Create Task
POST /tasks

Body:

json
Copy code
{
  "title": "Buy groceries",
  "description": "Milk, bread, and eggs",
  "status": "pending"
}
Response (201):

json
Copy code
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 1,
    "title": "Buy groceries",
    "status": "pending",
    "createdAt": "2025-10-29T10:00:00Z"
  }
}
📋 Get All Tasks
GET /tasks

Optional Query Params:

status = pending | in-progress | completed

sort = asc | desc (sort by created date)

Response (200):

json
Copy code
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [ ... ]
}
🔍 Get Task by ID
GET /tasks/:id

Response (200):

json
Copy code
{
  "success": true,
  "message": "Task retrieved successfully",
  "data": { ... }
}
Response (404):

json
Copy code
{ "success": false, "message": "Task not found" }
✏️ Update Task
PUT /tasks/:id

Body (example):

json
Copy code
{ "status": "completed" }
Response (200):

json
Copy code
{
  "success": true,
  "message": "Task updated successfully",
  "data": { ... }
}
🗑️ Delete Task
DELETE /tasks/:id

Response (200):

json
Copy code
{
  "success": true,
  "message": "Task deleted successfully",
  "data": { ... }
}
🚦 Error Handling
HTTP Code	Meaning	Example Response
400	Bad Request	{ "success": false, "message": "Title is required" }
404	Not Found	{ "success": false, "message": "Task not found" }
500	Internal Server Error	{ "success": false, "message": "Internal Server Error" }

🧠 Bonus Features
✅ Filtering by status
✅ Sorting by createdAt
✅ Persistent storage in tasks.json
✅ Ready for future expansion (auth, DB, etc.)

🧪 Postman Testing Checklist
Test Case	Method	URL	Expected Result
Create Task	POST	/tasks	201 Created
Get All Tasks	GET	/tasks	200 OK
Filter Tasks	GET	/tasks?status=pending	200 OK
Get Task by ID	GET	/tasks/1	200 OK
Invalid ID	GET	/tasks/999	404 Not Found
Update Task	PUT	/tasks/1	200 OK
Invalid Status	PUT	/tasks/1	400 Bad Request
Delete Task	DELETE	/tasks/1	200 OK

After testing, export your Postman collection and add it to your repo.