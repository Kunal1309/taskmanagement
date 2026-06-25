import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Edit2, Trash2, Calendar, Clock, CheckCircle2, Play, Circle } from 'lucide-react';

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, updateTask } = useTasks();

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Completed':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 glow-emerald';
      case 'In Progress':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20 glow-blue';
      default:
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'No due date';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = (dateStr, status) => {
    if (!dateStr || status === 'Completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(dateStr);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  };

  const handleStatusChange = async (newStatus) => {
    await updateTask(task._id, { status: newStatus });
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task._id);
    }
  };

  return (
    <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all duration-300 group">
      <div>
        {/* Title and Status Badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className={`font-semibold text-lg text-slate-100 line-clamp-2 ${task.status === 'Completed' ? 'line-through text-slate-400' : ''}`}>
            {task.title}
          </h3>
          <span className={`text-xs px-2.5 py-1 rounded-full border font-medium shrink-0 ${getStatusStyles(task.status)}`}>
            {task.status}
          </span>
        </div>

        {/* Description */}
        <p className={`text-slate-400 text-sm mb-5 line-clamp-3 leading-relaxed whitespace-pre-wrap ${task.status === 'Completed' ? 'text-slate-500 line-through' : ''}`}>
          {task.description || 'No description provided.'}
        </p>
      </div>

      {/* Footer Info and Actions */}
      <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
        {/* Due Date */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Calendar className="h-3.5 w-3.5 shrink-0" />
          <span className={`${isOverdue(task.dueDate, task.status) ? 'text-red-400 font-medium' : ''}`}>
            {formatDate(task.dueDate)}
          </span>
          {isOverdue(task.dueDate, task.status) && (
            <span className="flex items-center gap-0.5 text-red-500 font-semibold uppercase tracking-wider text-[10px] ml-1">
              <Clock className="h-3 w-3" />
              Overdue
            </span>
          )}
        </div>

        {/* Quick Transition & CRUD Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Status Quick Transitions */}
          {task.status === 'Pending' && (
            <button
              onClick={() => handleStatusChange('In Progress')}
              title="Start Task"
              className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-all cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
            </button>
          )}
          {task.status === 'In Progress' && (
            <button
              onClick={() => handleStatusChange('Completed')}
              title="Complete Task"
              className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
            </button>
          )}
          {task.status === 'Completed' && (
            <button
              onClick={() => handleStatusChange('Pending')}
              title="Reopen Task"
              className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition-all cursor-pointer"
            >
              <Circle className="h-4 w-4" />
            </button>
          )}

          {/* Edit Button */}
          <button
            onClick={() => onEdit(task)}
            title="Edit Task"
            className="p-1.5 rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200 transition-all cursor-pointer ml-1"
          >
            <Edit2 className="h-4 w-4" />
          </button>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            title="Delete Task"
            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
