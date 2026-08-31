import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { FaSignOutAlt, FaExclamationTriangle } from 'react-icons/fa';
const ProtectedRoute = ({ children, moduleKey = null }) => {
  const { isAuthenticated, hasPermission, logout, currentRole } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  if (moduleKey && !hasPermission(moduleKey, 'read')) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full overflow-x-hidden flex items-center justify-center">
            <div className="p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full my-12 space-y-4">
              <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto font-bold text-xl shadow-xs">
                <FaExclamationTriangle className="text-2xl" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-800">Access Restricted</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Your current account role (<strong className="text-teal-700">{currentRole}</strong>) does not have authorization to view this module.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => logout('Returned to Public Home Page.')}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <FaSignOutAlt />
                  <span>Return to Public Home Page</span>
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }
  return children;
};
export default ProtectedRoute;