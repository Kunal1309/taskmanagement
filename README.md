# 📋 TaskFlow — Full-Stack Task Management Application

A sleek, modern **Task Management Application** built with a **React** frontend (Vite + Tailwind CSS v4) and a **Node.js/Express** backend with **MongoDB** for persistence and **JWT** for secure authentication.

---

## ✨ Features

- 🔐 **User Authentication** — Register and login with JWT-secured sessions (30-day tokens, bcrypt password hashing)
- 📊 **Dashboard** — Visual stats grid displaying live counts of Pending, In Progress, and Completed tasks
- ✅ **Full CRUD** — Create, view, edit, and delete tasks with a polished modal interface
- 🔍 **Task Filtering** — Filter tasks by status (All / Pending / In Progress / Completed) with instant UI updates
- ⚡ **Quick Status Transitions** — One-click buttons to advance task status (Pending → In Progress → Completed)
- 📅 **Due Dates** — Optional due date with overdue detection and visual warnings
- 📱 **Responsive Design** — Mobile-friendly layout using a glassmorphic dark-mode aesthetic
- 🛡️ **Protected Routes** — Dashboard only accessible to authenticated users; sessions persist via localStorage

---

## 🛠️ Technology Stack

| Layer         | Technology                                   |
|---------------|----------------------------------------------|
| **Frontend**  | React 18, Vite 6, React Router DOM v7        |
| **Styling**   | Tailwind CSS v4 (`@tailwindcss/vite` plugin) |
| **Icons**     | Lucide React                                 |
| **Backend**   | Node.js, Express.js                          |
| **Database**  | MongoDB (Atlas or local), Mongoose ODM       |
| **Auth**      | JSON Web Tokens (JWT), bcryptjs              |
| **State**     | React Context API (AuthContext + TaskContext)|
| **Dev Tools** | nodemon, dotenv, cors                        |

---

## 📁 Project Structure

```
TaskManagement/
├── backend/
│   ├── config/
│   │   └── db.js                # Mongoose connection setup
│   ├── middleware/
│   │   └── auth.js              # JWT Bearer token middleware
│   ├── models/
│   │   ├── User.js              # User schema (name, email, hashed password)
│   │   └── Task.js              # Task schema (title, desc, status, dueDate, user)
│   ├── routes/
│   │   ├── auth.js              # POST /register, POST /login, GET /me
│   │   └── tasks.js             # GET/POST/PUT/DELETE /tasks
│   ├── .env                     # Backend environment variables
│   ├── package.json
│   └── server.js                # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Top nav with brand + logout
│   │   │   ├── ProtectedRoute.jsx   # Auth guard for dashboard
│   │   │   ├── TaskCard.jsx         # Task display card with actions
│   │   │   └── TaskFormModal.jsx    # Create/Edit task modal dialog
│   │   ├── context/
│   │   │   ├── AuthContext.jsx      # Auth state, login, register, logout
│   │   │   └── TaskContext.jsx      # Task CRUD state management
│   │   ├── pages/
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── Register.jsx         # Registration page
│   │   │   └── Dashboard.jsx        # Main task workspace
│   │   ├── App.jsx                  # Routes + Provider wrapping
│   │   ├── index.css                # Tailwind v4 + glassmorphic styles
│   │   └── main.jsx                 # Vite entrypoint
│   ├── .env                         # Frontend environment variables
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** v18+ and **npm** v9+
- **MongoDB**: Either [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud) or a local MongoDB instance

---

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd TaskManagement
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create or edit the `backend/.env` file:

```env
PORT=5001
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/taskmanager?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

> **For local MongoDB**, use:
> ```env
> MONGODB_URI=mongodb://127.0.0.1:27017/taskmanager
> ```

Start the backend development server:

```bash
npm run dev
```

The API will be available at: `http://localhost:5001`

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create or edit the `frontend/.env` file:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend development server:

```bash
npm run dev
```

The app will be available at: `http://localhost:5173`

---

### 4. Running Both Servers

Open **two terminal windows**:

```bash
# Terminal 1 — Backend
cd TaskManagement/backend && npm run dev

# Terminal 2 — Frontend
cd TaskManagement/frontend && npm run dev
```

Then open your browser at **http://localhost:5173**

---

## 🔌 API Reference

All task routes require the `Authorization: Bearer <token>` header.

### Auth Routes (`/api/auth`)

| Method | Endpoint             | Access  | Description                        |
|--------|----------------------|---------|------------------------------------|
| POST   | `/api/auth/register` | Public  | Register a new user                |
| POST   | `/api/auth/login`    | Public  | Login and receive a JWT token      |
| GET    | `/api/auth/me`       | Private | Fetch the authenticated user's profile |

**Register / Login Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Register / Login Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "<jwt_token>"
}
```

---

### Task Routes (`/api/tasks`) — All Private

| Method | Endpoint          | Description                              |
|--------|-------------------|------------------------------------------|
| GET    | `/api/tasks`      | Get all tasks (filter with `?status=In Progress`) |
| POST   | `/api/tasks`      | Create a new task                        |
| GET    | `/api/tasks/:id`  | Get a single task by ID                  |
| PUT    | `/api/tasks/:id`  | Update a task (title, desc, status, dueDate) |
| DELETE | `/api/tasks/:id`  | Delete a task                            |

**Create/Update Task Body:**
```json
{
  "title": "Redesign landing page",
  "description": "Update hero section and call-to-action buttons",
  "status": "In Progress",
  "dueDate": "2026-07-15"
}
```

**Task Status Values:** `"Pending"` | `"In Progress"` | `"Completed"`

---

## 📝 Assumptions Made

1. **Single User Per Session** — The app is designed for individual task management; there is no team/collaboration feature.
2. **JWT Expiry** — Tokens are valid for 30 days. After expiry, the user is automatically logged out and redirected to login.
3. **Due Dates Are Optional** — A task can be created without a due date. Overdue detection only applies when a due date is set and the task is not Completed.
4. **MongoDB Atlas** — The app is configured for MongoDB Atlas. For local development, replace the `MONGODB_URI` in `.env` with a local connection string.
5. **No Email Verification** — Registration is instant; no email confirmation flow is implemented.
6. **Task Ownership** — Tasks are strictly scoped to the creating user. Users cannot view or modify other users' tasks.
7. **Client-Side Filtering** — All tasks are fetched once on login and filtered client-side for instant UI response (no extra API calls on filter change).
8. **CORS** — The backend is configured to allow all origins (`*`) for development convenience. For production, restrict this to your deployed frontend domain.

---

## 🧪 Testing the API with Postman

Import the following flow into Postman:

1. **Register**: `POST http://localhost:5001/api/auth/register` with JSON body
2. **Login**: `POST http://localhost:5001/api/auth/login` → copy the `token` from the response
3. Set `Authorization` header to `Bearer <token>` for all task requests
4. **Create Task**: `POST http://localhost:5001/api/tasks`
5. **List Tasks**: `GET http://localhost:5001/api/tasks`
6. **Filter Tasks**: `GET http://localhost:5001/api/tasks?status=Pending`
7. **Update Task**: `PUT http://localhost:5001/api/tasks/:id`
8. **Delete Task**: `DELETE http://localhost:5001/api/tasks/:id`

---

## 🔒 Security Notes

- Passwords are hashed with **bcryptjs** (salt rounds: 10) before storage — never stored in plain text
- JWT tokens are signed with a secret key from `.env` — never commit `.env` to version control
- All task routes verify **token validity** and **task ownership** before any operation
- The `.gitignore` excludes all `.env` files from version control

---

## 🚀 Production Deployment Notes

1. Set `NODE_ENV=production` in the backend `.env`
2. Set `VITE_API_URL` to your deployed backend URL in the frontend `.env`
3. Build the frontend: `cd frontend && npm run build`
4. Serve the `frontend/dist` folder via a static host (Vercel, Netlify, etc.)
5. Deploy the `backend/` folder to a Node.js host (Railway, Render, Heroku, etc.)
6. Set all environment variables on your hosting platform's dashboard
