import React, { useState } from 'react';
import { LayoutGrid, Settings, LogOut, Plus, Trash2 } from 'lucide-react';
import { Project } from '../types';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
  badge?: number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group ${active
      ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400'
      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-200'
      }`}
  >
    <div className="flex items-center gap-3 w-full min-w-0">
      <Icon size={18} strokeWidth={active ? 2.5 : 2} className={active ? 'text-blue-600 dark:text-blue-500' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-400'} />
      <span className={`text-sm truncate ${active ? 'font-bold' : 'font-medium'}`}>{label}</span>
    </div>
    {typeof badge === 'number' && badge > 0 && (
      <span className="text-[10px] bg-white dark:bg-slate-950 font-bold px-2 py-0.5 rounded-full text-blue-600 dark:text-blue-400 shadow-sm border border-slate-100 dark:border-slate-800">
        {badge}
      </span>
    )}
  </button>
);

interface SidebarProps {
  projects: Project[];
  activeProjectId: string | null;
  setActiveProjectId: (id: string) => void;
  onAdd: (name: string) => void;
  onDelete: (id: string) => void;
  logout: () => void;
  onSettingsClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ projects, activeProjectId, setActiveProjectId, onAdd, onDelete, logout, onSettingsClick }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      onAdd(newProjectName);
      setNewProjectName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="w-64 bg-white dark:bg-slate-950 border-r border-slate-100 dark:border-slate-800 flex flex-col h-screen fixed left-0 top-0 transition-colors">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/20 transform -rotate-6">
            <svg className="w-5 h-5 text-white transform rotate-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">TodoMaster</h1>
        </div>

        <div className="space-y-6">
          <div>
            <SidebarItem icon={LayoutGrid} label="Dashboard" active />
          </div>

          <div>
            <div className="flex items-center justify-between px-3 mb-2">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Projects</span>
              <button
                onClick={() => setIsAdding(true)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="space-y-1">
              {projects.map(project => (
                <div key={project._id} className="relative group">
                  <button
                    onClick={() => setActiveProjectId(project._id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${activeProjectId === project._id
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
                      }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${project.color || 'bg-blue-500'}`} />
                    <span className="truncate flex-1 text-left">{project.name}</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(project._id);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            {isAdding && (
              <form onSubmit={handleSubmit} className="mt-2 px-3">
                <input
                  type="text"
                  autoFocus
                  placeholder="Project name..."
                  value={newProjectName}
                  onChange={e => setNewProjectName(e.target.value)}
                  onBlur={() => !newProjectName.trim() && setIsAdding(false)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-blue-200 dark:border-blue-900 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white"
                />
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 space-y-1 border-t border-slate-100 dark:border-slate-800 transition-colors">
        <SidebarItem icon={Settings} label="Settings" onClick={onSettingsClick} />
        <SidebarItem icon={LogOut} label="Sign Out" onClick={logout} />
      </div>
    </div>
  );
};

export default Sidebar;
