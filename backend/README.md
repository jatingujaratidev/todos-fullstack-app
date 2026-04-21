# Smart Task Manager - Backend

This is the backend REST API for the **Smart Task Manager** application, built with **Node.js**, **Express**, and **MongoDB**.

## Features

- **Authentication via JWT**: Secure login and registration. User passwords are encrypted using `bcryptjs`.
- **Projects Management**: CRUD operations for projects.
- **Task Management**: Endpoints for creating Tasks (Todos), categorized by Project or User. Supports due dates, priorities, categories, and completion status.
- **Database**: Schemas managed via `mongoose`.

## Technologies Used

- Node.js & Express
- MongoDB & Mongoose
- JSON Web Token (JWT)
- bcryptjs
- cors
- dotenv

## Getting Started

### 1. Environment Variables

Create a `.env` file in the root of the `backend` directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo-app
JWT_SECRET=super_secret_jwt_key_that_should_be_long_123!
```

Ensure your MongoDB instance is running locally on port `27017` or update the `MONGO_URI` to match your cluster string.

### 2. Available Scripts

#### `npm install`
Installs all backend dependencies.

#### `npm start`
Starts the Express server normally using Node.

#### `npm run dev`
Starts the Express server using `nodemon`, which will automatically restart the server upon file changes. This is recommended for local development.

### 3. Seeding the Database

If you want to view a fully populated application with healthcare-related sample data, you can run the seed script:

```bash
node seedHealthcareData.js
```
This will create an account `jatingujarati.dev@gmail.com` with the password `password123` and populate it with several projects and tasks.
