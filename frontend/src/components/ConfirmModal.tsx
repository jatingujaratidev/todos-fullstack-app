import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[24px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 border border-slate-200 dark:border-slate-800">
        <div className="p-8 text-center relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-rose-500/10 blur-3xl rounded-full pointer-events-none"></div>

          <div className="relative w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mx-auto mb-6 transform rotate-3 border border-rose-200 dark:border-rose-800/50 shadow-sm">
            <AlertTriangle size={32} className="text-rose-600 dark:text-rose-500 -rotate-3" strokeWidth={2} />
          </div>

          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">{title}</h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            {message}
          </p>

          <div className="flex gap-3 relative z-10">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3.5 text-sm font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-all active:scale-95 border border-transparent dark:border-slate-700"
            >
              Cancel
            </button>
            <button
              onClick={() => { onConfirm(); onClose(); }}
              className="flex-1 px-4 py-3.5 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-all active:scale-95 shadow-lg shadow-rose-600/25 border border-transparent hover:border-rose-500"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
