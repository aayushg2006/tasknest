# 📝 TaskNest

TaskNest is a modern, full-stack **Task Management application** built with the **MERN stack** (MongoDB, Express.js, React, Node.js).  
It helps users organize their goals efficiently and features a unique **AI Magic Suggest** tool powered by **Google Vertex AI (Gemini 2.5 Flash)** to automatically generate professional task descriptions.

---

## ✨ Features

- **User Authentication**  
  Secure user registration and login using **JWT (JSON Web Tokens)** and **bcrypt** password hashing.

- **Task Management (CRUD)**  
  Create, read, update (mark as completed), and delete tasks with ease.

- **AI-Powered Task Suggestions**  
  Use the **✨ Magic Suggest** button to generate concise, professional task descriptions based on the task title using Google Vertex AI.

- **Task Prioritization & Deadlines**  
  Assign priorities (Low, Medium, High) and set due dates for better productivity.

- **Responsive UI**  
  Clean, modern, and fully responsive interface built with **React** and **Tailwind CSS v4**.

---

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS (v4)
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Google Cloud Vertex AI SDK (`@google-cloud/vertexai`)

---

## 🚀 Getting Started

Follow the steps below to run TaskNest locally.

---

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **MongoDB** (Local instance or MongoDB Atlas)
- **Google Cloud Project**
  - Vertex AI API enabled
  - Service Account with proper permissions

---

## 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd tasknest
````

---

## 2️⃣ Backend Setup

Navigate to the backend folder and install dependencies:

```bash
cd backend
npm install
```

### Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
FRONTEND_URL=http://localhost:5173
GOOGLE_PROJECT_ID=your_google_cloud_project_id
GOOGLE_LOCATION=your_google_cloud_location  # e.g. us-central1
```

### Google Cloud Credentials

* Place your **service account JSON key** file inside the `backend/` directory
* This file is already ignored by `.gitignore`
* Optionally, set the following system environment variable:

```bash
export GOOGLE_APPLICATION_CREDENTIALS=backend/service-account.json
```

### Start Backend Server

```bash
npm start
```

Backend will run on:
`http://localhost:5000`

---

## 3️⃣ Frontend Setup

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
```

### (Optional) Frontend Environment Variables

Create a `.env` file in `frontend/` if the backend URL differs:

```env
VITE_API_URL=http://localhost:5000/api
```

### Start Frontend Server

```bash
npm run dev
```

Frontend will be available at:
`http://localhost:5173`

---

## 📡 API Endpoints

### Authentication (`/api/auth`)

* `POST /register` → Register a new user
* `POST /login` → Login user and receive JWT

---

### Tasks (`/api/tasks`) *(JWT Required)*

* `GET /` → Fetch all tasks for logged-in user
* `POST /` → Create a new task
* `PUT /:id` → Update task (status, priority, etc.)
* `DELETE /:id` → Delete a task

---

### AI Services (`/api/ai`) *(JWT Required)*

* `POST /suggest`
  **Request Body:**

  ```json
  {
    "title": "Task title"
  }
  ```

  **Response:**
  AI-generated professional task description.

---

## 📁 Folder Structure

```text
tasknest/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Auth, Task & AI logic
│   ├── middleware/      # JWT auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── server.js        # Backend entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── pages/       # Login, Register, Dashboard
    │   ├── api.js       # Axios configuration
    │   ├── App.jsx      # Routes
    │   ├── main.jsx     # Entry point
    │   └── style.css    # Tailwind CSS entry
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 📜 License

This project is licensed under the **ISC License**.

---

### ⭐ If you find this project useful, consider starring the repository!

```
```
