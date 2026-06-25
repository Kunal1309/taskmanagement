import React from 'react';
import { useAuth } from '../context/AuthContext';
import { CheckSquare, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="glass-card sticky top-0 z-50 px-6 py-4 border-b border-white/5 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-600/20 text-blue-500 rounded-lg glow-blue">
            <CheckSquare className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            TaskFlow
          </span>
        </div>

        {/* User Actions */}
        {user && (
          <div className="flex items-center gap-6">
            {/* User Profile Info */}
            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-slate-300 text-sm font-medium">
              <div className="p-1 bg-purple-500/20 text-purple-400 rounded-full">
                <User className="h-4 w-4" />
              </div>
              <span>{user.name}</span>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-red-400 transition-colors duration-200 py-1.5 px-3 rounded-lg hover:bg-red-500/10 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
