import React, { useState, useEffect, useCallback } from 'react';
import { Check, Trash2, Plus, Edit2, Search } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import EditProjectModal from './EditProjectModal';
import EditTodoModal from './EditTodoModal';
import ConfirmModal from './ConfirmModal';
import { Project, Todo } from '../types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'info' | 'blue' | 'high' | 'urgent' | 'low';
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'default' }) => {
  const styles: Record<string, string> = {
    default: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400",
    success: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400",
    warning: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
    info: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
    high: "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400",
    urgent: "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-400",
    low: "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
  };
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${styles[variant] || styles.default}`}>
      {children}
    </span>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95";
  const variants: Record<string, string> = {
    primary: "bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600 shadow-sm",
    secondary: "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700",
    ghost: "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200",
    outline: "border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
  };
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const isCompleted = todo.completed;

  let prioVariant: BadgeProps['variant'] = 'info';
  if (todo.priority === 'High Priority') prioVariant = 'high';
  else if (todo.priority === 'Urgent') prioVariant = 'urgent';
  else if (todo.priority === 'Low') prioVariant = 'low';

  return (
    <div className={`group flex items-start gap-4 p-3 rounded-xl border transition-all duration-200 ${isCompleted
        ? 'bg-slate-50 dark:bg-slate-900/50 border-transparent dark:border-transparent'
        : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-blue-100 dark:hover:border-blue-800 hover:shadow-sm'
      }`}>
      <button
        onClick={onToggle}
        className={`mt-1 flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-all ${isCompleted
            ? 'bg-blue-600 border-blue-600 text-white dark:bg-blue-500 dark:border-blue-500'
            : 'border-slate-300 dark:border-slate-600 group-hover:border-blue-400 dark:group-hover:border-blue-500 text-transparent'
          }`}
      >
        <Check size={12} strokeWidth={4} />
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h4 className={`text-sm font-semibold truncate ${isCompleted ? 'text-slate-400 dark:text-slate-500 line-through' : 'text-slate-900 dark:text-slate-100'}`}>
            {todo.title}
          </h4>
          {todo.priority && <Badge variant={prioVariant}>{todo.priority}</Badge>}
          {todo.category && <Badge variant="default">{todo.category}</Badge>}
          {todo.dueDate && (
            <Badge variant="warning">{format(new Date(todo.dueDate), 'MMM d')}</Badge>
          )}
        </div>
        {todo.description && (
          <p className={`text-xs ${isCompleted ? 'text-slate-300 dark:text-slate-600' : 'text-slate-500 dark:text-slate-400'}`}>
            {todo.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onEdit} className="p-1 text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-md">
          <Edit2 size={14} />
        </button>
        <button onClick={onDelete} className="p-1 text-slate-400 dark:text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-md">
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

interface ProjectViewProps {
  project: Project;
  onUpdateProject: (project: Project) => void;
  onDeleteProject: () => void;
}

const ProjectView: React.FC<ProjectViewProps> = ({ project, onUpdateProject, onDeleteProject }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [editProjectOpen, setEditProjectOpen] = useState(false);
  const [todoToEdit, setTodoToEdit] = useState<Todo | null>(null);
  const [todoToDelete, setTodoToDelete] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/todos/project/${project._id}`);
      setTodos(res.data);
    } catch {
      toast.error('Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, [project._id]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const parseTodoMetadata = (input: string) => {
    let title = input;
    let category = "General";
    let priority = "Medium";

    const catMatch = input.match(/#(\w+)/);
    if (catMatch) category = catMatch[1];

    const prioMatch = input.match(/!(low|medium|high|urgent)/i);
    if (prioMatch) {
      const p = prioMatch[1].toLowerCase();
      priority = p === 'high' ? 'High Priority' : p.charAt(0).toUpperCase() + p.slice(1);
    }

    title = input.replace(/#\w+/g, '').replace(/!(low|medium|high|urgent)/ig, '').trim();

    return { title, category, priority };
  };

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;

    const { title, category, priority } = parseTodoMetadata(newTodoTitle);

    const isDuplicate = todos.some(t => t.title.toLowerCase() === title.toLowerCase());
    if (isDuplicate) {
      toast.error('A todo with this title already exists in the project');
      return;
    }

    try {
      const res = await api.post('/todos', {
        title,
        category,
        priority,
        project: project._id
      });
      setTodos([res.data, ...todos]);
      setNewTodoTitle('');
      toast.success('Todo recorded');
    } catch {
      toast.error('Failed to record todo');
    }
  };

  const toggleTodoStatus = async (id: string, currentStatus: boolean) => {
    try {
      const updatedTodos = todos.map(t => t._id === id ? { ...t, completed: !currentStatus } : t);
      setTodos(updatedTodos);
      await api.put(`/todos/${id}`, { completed: !currentStatus });
    } catch {
      fetchTodos();
      toast.error('Failed to update todo status');
    }
  };

  const handleEditTodoSave = async (updatedTodo: Todo) => {
    try {
      const res = await api.put(`/todos/${updatedTodo._id}`, updatedTodo);
      setTodos(todos.map(t => t._id === res.data._id ? res.data : t));
      toast.success('Todo updated');
    } catch {
      toast.error('Failed to update todo');
    }
  };

  const executeDeleteTodo = async () => {
    if (!todoToDelete) return;
    try {
      await api.delete(`/todos/${todoToDelete}`);
      setTodos(todos.filter(t => t._id !== todoToDelete));
      toast.success('Todo deleted');
    } catch {
      toast.error('Failed to delete todo');
    } finally {
      setTodoToDelete(null);
    }
  };

  const completedCount = todos.filter(t => t.completed).length;
  const progressPercentage = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  const filteredTodos = todos.filter(t => {
    if (filter === 'Pending' && t.completed) return false;
    if (filter === 'Completed' && !t.completed) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        (t.description || '').toLowerCase().includes(q) ||
        (t.category || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-12 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 animate-pulse"></div>
        ))}
      </div>
    );
  }

  const dueDateFormatted = project.dueDate
    ? format(new Date(project.dueDate), 'MMM d, yyyy')
    : 'No Date Set';

  return (
    <div className="max-w-5xl mx-auto pb-6">
      {/* Project Title & Meta */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{project.name}</h2>
            <div className="flex gap-1">
              <button onClick={() => setEditProjectOpen(true)} className="p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-full transition" title="Edit Project">
                <Edit2 size={16} />
              </button>
              <button onClick={onDeleteProject} className="p-1.5 text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-600 dark:hover:text-rose-400 rounded-full transition" title="Delete Project">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl leading-relaxed mt-1">
            Manage your project efficiently. Keep track of what needs to be done.
          </p>
        </div>
        <div className="flex items-center -space-x-2">
          {[1, 2].map(i => (
            <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${project._id}${i}`} className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-800" alt="avatar" />
          ))}
          <div className="w-7 h-7 rounded-full border-2 border-white dark:border-slate-950 bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400 dark:text-slate-300">+{todos.length}</div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-5 mb-6 flex lg:flex-row flex-col gap-6 shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="flex-1 w-full">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Progress</span>
            <span className="text-xl font-black text-blue-600 dark:text-blue-400">{progressPercentage}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className={`h-full bg-blue-500 dark:bg-blue-600 rounded-full transition-all duration-500`} style={{ width: `${progressPercentage}%` }} />
          </div>
        </div>

        <div className="flex gap-3">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-100 dark:border-slate-800 shadow-sm min-w[100px]">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Due</p>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{dueDateFormatted}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-100 dark:border-slate-800 shadow-sm min-w[100px]">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
            <Badge variant={progressPercentage === 100 && todos.length > 0 ? "success" : "blue"}>
              {progressPercentage === 100 && todos.length > 0 ? "Completed" : project.status || "On Track"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Adding Todo Form */}
      <form onSubmit={handleAddTodo} className="mb-4">
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Plus size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={newTodoTitle}
                onChange={e => setNewTodoTitle(e.target.value)}
                placeholder="Quick add todo... (e.g. Design #UI !High)"
                className="w-full pl-9 pr-3 py-2 bg-slate-100 dark:bg-slate-900 border-transparent dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl text-sm focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 focus:outline-none transition-all"
              />
            </div>
            <Button type="submit" disabled={!newTodoTitle.trim()} className="px-4 py-2 text-sm disabled:opacity-50 min-w-fit">Add</Button>
          </div>
        </div>
      </form>

      {/* Todo Section */}
      <section>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Todos</h3>
            <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-transparent dark:border-slate-800">
              {['All', 'Pending', 'Completed'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${filter === tab ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="relative group w-full sm:w-auto">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search todos..."
              className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-xs focus:bg-white dark:focus:bg-slate-950 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 focus:border-blue-300 dark:focus:border-blue-700 text-slate-900 dark:text-slate-100 transition-all outline-none w-full sm:w-48"
            />
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {filteredTodos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggle={() => toggleTodoStatus(todo._id, todo.completed)}
              onEdit={() => setTodoToEdit(todo)}
              onDelete={() => setTodoToDelete(todo._id)}
            />
          ))}
          {filteredTodos.length === 0 && (
            <div className="py-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
              <p className="text-slate-400 dark:text-slate-500 text-sm">
                {searchQuery ? `No todos found matching "${searchQuery}"` : `No todos found for "${filter}".`}
              </p>
            </div>
          )}
        </div>

      </section>

      {/* Modals */}
      <EditProjectModal
        isOpen={editProjectOpen}
        onClose={() => setEditProjectOpen(false)}
        project={project}
        onSave={onUpdateProject}
      />

      <EditTodoModal
        isOpen={!!todoToEdit}
        onClose={() => setTodoToEdit(null)}
        todo={todoToEdit}
        onSave={handleEditTodoSave}
        existingTodos={todos}
      />

      <ConfirmModal
        isOpen={!!todoToDelete}
        onClose={() => setTodoToDelete(null)}
        onConfirm={executeDeleteTodo}
        title="Delete Todo"
        message="Are you sure you want to delete this todo? This action cannot be undone."
      />
    </div>
  );
};

export default ProjectView;
