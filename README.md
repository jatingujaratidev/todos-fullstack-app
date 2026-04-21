# TodoMaster - Creative Studio Dashboard

TodoMaster is a beautifully designed, modern, full-stack project & todo management application built using the MERN stack. It embraces maximum data density whilst leveraging responsive dark mode elements, strict types, and resilient RESTful communication to seamlessly structure and track work.

## ✨ Key Features
- **Strict TypeScript Validation:** Frontend environment statically typed eliminating runtime bugs with enforced interfaces.
- **Robust Authentication Flow:** JSON Web Token (JWT) secured Login / Register screens paired with `PrivateRoute` application guarding.
- **Dynamic Projects:** Instantly provision, update, and manage workspaces representing varied projects in a beautiful Dashboard layout.
- **Advanced Todo Tracking:** Add, categorize, schedule, and validate todos directly within individual project scopes alongside live progress calculation.
- **Anti-Duplication:** Proactive validation ensures users cannot create identically named projects or duplicated todos across their boards.
- **Smart Theming:** Effortlessly transition between rich Light/Dark display modes persisted globally via customized React Contexts.
- **Premium Aesthetics:** Relies strictly on polished `Tailwind CSS`, responsive scaling, and stunning Micro-Animations via `lucide-react`.

---

## 💻 Tech Stack
-   **Frontend**: React + Vite + TypeScript + Tailwind CSS + React Router + Axios
-   **Backend**: Node.js + Express + Mongoose (REST API)
-   **Database**: MongoDB (Local/Atlas Configured)
-   **Tooling**: ESLint, TS-Node, Lucide-Icons

---

## 🚀 Setup & Installation Guide

To run the application locally, you will need concurrently running terminals for both the backend server and the frontend client. Ensure you have **Node.js** and **MongoDB** installed on your system.

### 1. Backend Configuration
1. Open your terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the necessary server dependencies:
   ```bash
   npm install
   ```
3. Set up the Environment Variables:
   Inside the `backend/` directory, ensure there is a `.env` file containing the following:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/todomaster
   JWT_SECRET=your_super_secret_key_here
   ```
4. Start the Backend API Server:
   ```bash
   npm run dev
   ```
   *The server will start processing on http://localhost:5000 and log "Connected to MongoDB".*

### 2. Frontend Configuration
1. Pop open a second, separate terminal window and move into the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the required client dependencies:
   ```bash
   npm install
   ```
3. Set up the Environment Variables:
   Inside the `frontend/` directory, create a `.env` file mapping the backend link:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Once installation completes, boot up the Vite development server:
   ```bash
   npm run dev
   ```
5. Launch the application:
   *Open the returned local URL (typically http://localhost:5173/) inside your browser and begin managing your projects!*
