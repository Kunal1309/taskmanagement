import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskFormModal from '../components/TaskFormModal';
import { Plus, ListTodo, CircleDot, Activity, CheckCircle2, Inbox, AlertCircle, Loader } from 'lucide-react';

const Dashboard = () => {
  const { tasks, loading, error, filterStatus, setFilterStatus } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  // Calculate statistics in real-time
  const totalTasksCount = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  // Filter tasks for display
  const displayedTasks = filterStatus === 'All'
    ? tasks
    : tasks.filter((t) => t.status === filterStatus);

  const handleEditClick = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleCreateClick = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTaskToEdit(null);
  };

  return (
    <div className="min-h-screen bg-[#080b11] text-slate-100 flex flex-col pb-12">
      {/* Top Navbar */}
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-6 pt-8">
        {/* Upper Dashboard Heading Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white m-0">Task Workspace</h1>
            <p className="text-slate-400 text-sm mt-1.5">Organize, track, and complete your tasks in real time.</p>
          </div>
          <button
            onClick={handleCreateClick}
            className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 font-semibold text-white text-sm rounded-xl transition-all cursor-pointer shadow-lg hover:shadow-blue-500/20 glow-blue self-start md:self-auto"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Create Task</span>
          </button>
        </div>

        {/* Global Errors Alert */}
        {error && (
          <div className="flex items-start gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/25 p-4 rounded-xl mb-6">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">Workspace sync issue</p>
              <p className="text-xs opacity-90 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Task Metric Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Card: Total */}
          <div className="glass-card rounded-xl p-5 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 bg-slate-500/10 text-slate-400 rounded-xl">
              <ListTodo className="h-6 w-6" />
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Tasks</p>
              <p className="text-2xl font-bold mt-1 text-slate-100">{totalTasksCount}</p>
            </div>
          </div>

          {/* Card: Pending */}
          <div className="glass-card rounded-xl p-5 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
              <CircleDot className="h-6 w-6" />
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Pending</p>
              <p className="text-2xl font-bold mt-1 text-amber-400">{pendingCount}</p>
            </div>
          </div>

          {/* Card: In Progress */}
          <div className="glass-card rounded-xl p-5 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl glow-blue">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">In Progress</p>
              <p className="text-2xl font-bold mt-1 text-blue-400">{inProgressCount}</p>
            </div>
          </div>

          {/* Card: Completed */}
          <div className="glass-card rounded-xl p-5 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl glow-emerald">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Completed</p>
              <p className="text-2xl font-bold mt-1 text-emerald-400">{completedCount}</p>
            </div>
          </div>
        </div>

        {/* Filter Controls Panel */}
        <div className="glass-card rounded-xl p-3 border border-white/5 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Tabs */}
          <div className="flex flex-wrap gap-1 bg-white/5 p-1 rounded-xl w-full sm:w-auto">
            {[
              { id: 'All', label: 'All', count: totalTasksCount },
              { id: 'Pending', label: 'Pending', count: pendingCount },
              { id: 'In Progress', label: 'In Progress', count: inProgressCount },
              { id: 'Completed', label: 'Completed', count: completedCount },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2 flex-grow sm:flex-grow-0 justify-center ${
                  filterStatus === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    filterStatus === tab.id ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400 self-end sm:self-auto pr-3 font-medium">
            Showing {displayedTasks.length} task{displayedTasks.length === 1 ? '' : 's'}
          </div>
        </div>

        {/* Workspace Tasks Grid */}
        {loading && tasks.length === 0 ? (
          /* Loading Skeletons */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-card rounded-xl p-5 border border-white/5 h-48 animate-pulse flex flex-col justify-between">
                <div>
                  <div className="h-5 bg-white/10 rounded w-2/3 mb-4"></div>
                  <div className="h-3 bg-white/10 rounded w-full mb-2"></div>
                  <div className="h-3 bg-white/10 rounded w-5/6"></div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                  <div className="h-3 bg-white/10 rounded w-1/3"></div>
                  <div className="h-7 bg-white/10 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : displayedTasks.length === 0 ? (
          /* Empty Placeholder view */
          <div className="glass-card rounded-xl p-12 border border-white/5 flex flex-col items-center justify-center text-center max-w-xl mx-auto mt-8">
            <div className="p-4 bg-slate-500/15 text-slate-400 rounded-full mb-4">
              <Inbox className="h-12 w-12" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Workspace is empty</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-sm">
              {filterStatus === 'All'
                ? "You haven't created any tasks yet. Get organized by adding your first task today!"
                : `No tasks found matching "${filterStatus}" status. Click the create button to start.`}
            </p>
            {filterStatus === 'All' && (
              <button
                onClick={handleCreateClick}
                className="mt-6 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md cursor-pointer"
              >
                Get Started
              </button>
            )}
          </div>
        ) : (
          /* Render Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedTasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={handleEditClick} />
            ))}
          </div>
        )}
      </main>

      {/* Task Creation & Update Modal Dialog */}
      <TaskFormModal isOpen={isModalOpen} onClose={handleCloseModal} taskToEdit={taskToEdit} />
    </div>
  );
};

export default Dashboard;
