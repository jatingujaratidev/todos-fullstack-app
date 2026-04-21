# Smart Task Manager - Frontend

This is the frontend client for the **Smart Task Manager** application, built with [React](https://react.dev/), [Vite](https://vitejs.dev/), and [Tailwind CSS v4](https://tailwindcss.com/).

## Features

- **Authentication**: User login and registration.
- **Projects & Kanban Board**: Drag-and-drop support to move tasks across different stages.
- **Dashboard**: Track upcoming and overdue tasks, recent projects, and overall progress.
- **Responsive Design**: Mobile-friendly and clean user interface.
- **Routing**: Client-side routing with `react-router-dom` using protected routes.

## Technologies Used

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Axios (for API requests)
- React Hot Toast (for notifications)
- Lucide React (for icons)
- date-fns (for date manipulation)

## Environment Variables

Create a `.env` file in the root of the `frontend` directory and add the following:

```env
# URL for the Node.js backend
VITE_API_URL=http://localhost:5000/api
```

## Available Scripts

In the project directory, you can run:

### `npm install` or `pnpm install`

Installs all the required dependencies.

### `npm run dev` or `pnpm dev`

Runs the app in the development mode.\
Open [http://localhost:5173](http://localhost:5173) to view it in your browser.
The page will reload when you make changes.

### `npm run build` or `pnpm build`

Builds the app for production to the `dist` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run lint` or `pnpm lint`

Lints the codebase using ESLint to catch syntax and style issues.
