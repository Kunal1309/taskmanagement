import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0f19]">
        <div className="flex flex-col items-center">
          <div className="relative">
            {/* Pulsing glow ring */}
            <div className="absolute inset-0 rounded-full blur-md bg-blue-500/30 animate-pulse"></div>
            {/* Spinning loader */}
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 relative z-10"></div>
          </div>
          <p className="mt-6 text-slate-400 font-medium text-sm tracking-wide animate-pulse">
            Verifying session credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
