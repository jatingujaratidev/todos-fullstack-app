import React, { useState, useEffect, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import ProjectView from '../components/ProjectView';
import ConfirmModal from '../components/ConfirmModal';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { X, Moon, Sun, ArrowRight, ShieldCheck, Mail, Calendar } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { Project, User } from '../types';

interface HeaderProps {
  projectName?: string;
  user?: User;
  onProfileClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ projectName, user, onProfileClick }) => (
  <header className="h-14 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-10 w-full mb-2 transition-colors">
    <div className="flex items-center gap-2 text-sm text-slate-400 dark:text-slate-500">
      <span>Projects</span>
      <span>/</span>
      <span className="text-blue-600 dark:text-blue-400 font-medium truncate max-w-[200px]">{projectName || 'Select a project'}</span>
    </div>

    <div className="flex items-center gap-4">
      <button onClick={onProfileClick} className="flex items-center gap-3 rounded-full hover:ring-2 hover:ring-blue-100 dark:hover:ring-blue-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500">
        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center font-bold text-blue-700 dark:text-blue-400 text-xs shadow-sm">
          {user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
      </button>
    </div>
  </header>
);

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: User;
  onLogout: () => void;
  projectCount: number;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, user, onLogout, projectCount }) => {
  if (!isOpen) return null;

  const joinedDate = user?.createdAt ? format(new Date(user.createdAt), 'MMM yyyy') : 'Recently';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 relative z-10">
          <h2 className="text-lg font-black text-slate-900 dark:text-white">Profile Identity</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md">
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        <div className="text-center relative">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-600 to-sky-500"></div>

          <div className="relative pt-12 pb-6 px-8">
            <div className="w-24 h-24 mx-auto rounded-full bg-white dark:bg-slate-950 p-1 mb-4 shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-blue-100 text-blue-700 dark:from-blue-900 dark:to-blue-950 dark:text-blue-400 to-sky-50 flex items-center justify-center font-black text-4xl uppercase relative overflow-hidden group">
                <span className="relative z-10">{user?.name?.charAt(0) || 'U'}</span>
              </div>
            </div>

            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">{user?.name}</h3>

            <div className="flex items-center justify-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-500 mb-6 bg-emerald-50 dark:bg-emerald-900/30 w-fit mx-auto px-2 py-0.5 rounded-full border border-emerald-100 dark:border-emerald-800/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Online Account
            </div>

            <div className="space-y-2 mb-6 text-left">
              <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <Mail size={16} className="text-slate-400" />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{user?.email}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <ShieldCheck size={16} className="text-blue-500" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Role</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Creator</p>
                  </div>
                </div>

                <div className="flex-1 flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <Calendar size={16} className="text-sky-500" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Joined</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{joinedDate}</p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/50 flex justify-between items-center">
                <span className="text-xs font-bold text-blue-700 dark:text-blue-400">Total Studio Projects</span>
                <span className="text-lg font-black text-blue-700 dark:text-blue-400">{projectCount || 0}</span>
              </div>
            </div>

            <button
              onClick={() => { onClose(); onLogout(); }}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-slate-800 hover:bg-rose-600 dark:hover:bg-rose-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-md active:scale-95"
            >
              Sign Out Securely
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useContext(ThemeContext);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-md shadow-sm">
            <X size={16} />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Appearance</h3>
            <div className="flex gap-4">
              <button
                onClick={() => setTheme('light')}
                className={`flex-1 flex flex-col items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all shadow-sm ${theme === 'light' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-400'
                  }`}
              >
                <Sun size={24} />
                <span className="text-sm font-medium">Light</span>
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`flex-1 flex flex-col items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all shadow-sm ${theme === 'dark' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-400'
                  }`}
              >
                <Moon size={24} />
                <span className="text-sm font-medium">Dark</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  const fetchProjects = React.useCallback(async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
      if (res.data.length > 0 && !activeProjectId) {
        setActiveProjectId(res.data[0]._id);
      }
    } catch {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, [activeProjectId]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleAddProject = async (name: string) => {
    const trimmedName = name.trim();
    if (trimmedName.length < 3) {
      toast.error('Project name must be at least 3 characters long');
      return;
    }
    if (projects.some(p => p.name.toLowerCase() === trimmedName.toLowerCase())) {
      toast.error('A project with this name already exists');
      return;
    }

    try {
      const res = await api.post('/projects', { name: trimmedName });
      setProjects([res.data, ...projects]);
      setActiveProjectId(res.data._id);
      toast.success('Project created');
    } catch {
      toast.error('Failed to create project');
    }
  };

  const executeDeleteProject = async () => {
    if (!projectToDelete) return;
    try {
      await api.delete(`/projects/${projectToDelete}`);
      setProjects(projects.filter(p => p._id !== projectToDelete));
      if (activeProjectId === projectToDelete) {
        setActiveProjectId(projects.length > 1 ? projects[0]._id : null);
      }
      toast.success('Project deleted');
    } catch {
      toast.error('Failed to delete project');
    } finally {
      setProjectToDelete(null);
    }
  };

  const handleUpdateProject = async (updatedProject: Project) => {
    try {
      const res = await api.put(`/projects/${updatedProject._id}`, {
        name: updatedProject.name,
        status: updatedProject.status,
        dueDate: updatedProject.dueDate,
        color: updatedProject.color
      });
      setProjects(projects.map(p => p._id === res.data._id ? res.data : p));
      toast.success('Project updated');
    } catch {
      toast.error('Failed to update project');
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white dark:bg-slate-950">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  const activeProject = projects.find(p => p._id === activeProjectId);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors flex">
      <Sidebar
        projects={projects}
        activeProjectId={activeProjectId}
        setActiveProjectId={setActiveProjectId}
        onAdd={handleAddProject}
        onDelete={(id: string) => setProjectToDelete(id)}
        logout={logout}
        onSettingsClick={() => setSettingsOpen(true)}
      />

      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        <Header
          projectName={activeProject?.name}
          user={user || undefined}
          onProfileClick={() => setProfileOpen(true)}
        />

        <div className="flex-1 overflow-y-auto px-6 py-4 relative">
          {activeProject ? (
            <ProjectView
              project={activeProject}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={() => setProjectToDelete(activeProject._id)}
            />
          ) : (
            <div className="max-w-5xl mx-auto flex flex-col items-center justify-center h-[60vh] text-center">
              <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 shadow-sm">
                <svg className="w-10 h-10 text-blue-400 dark:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">No Projects Selected</h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed font-medium">Create a new project from the sidebar to start organizing your work and keeping track of your creative process.</p>
            </div>
          )}
        </div>
      </main>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        user={user || undefined}
        onLogout={logout}
        projectCount={projects.length}
      />

      <ConfirmModal
        isOpen={!!projectToDelete}
        onClose={() => setProjectToDelete(null)}
        onConfirm={executeDeleteProject}
        title="Delete Project"
        message="Are you sure you want to delete this project? All todos associated with it will be permanently deleted."
      />
    </div>
  );
};

export default Dashboard;
