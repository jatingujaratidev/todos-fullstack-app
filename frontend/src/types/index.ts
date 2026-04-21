export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface Project {
  _id: string;
  name: string;
  color?: string;
  dueDate?: string;
  status?: string;
  user?: string;
}

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority?: string;
  category?: string;
  dueDate?: string;
  project: string;
  user?: string;
}
