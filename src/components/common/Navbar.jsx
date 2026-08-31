import React, { useState } from 'react';
import { useAuth, useHospital } from '../../context';
import { HOSPITAL_BRANCHES } from '../../services/locationService';
import { ROLES } from '../../config/rbacConfig';
import { Link, useNavigate } from 'react-router-dom';
import UserProfileModal from './UserProfileModal';
import {
  FaBell,
  FaSignOutAlt,
  FaChevronDown,
  FaMapMarkerAlt,
  FaUserCheck,
  FaUserShield,
  FaUserMd,
  FaUserPlus,
  FaBars,
} from 'react-icons/fa';
const Navbar = ({ onToggleMobileSidebar }) => {
  const { user, currentRole, logout } = useAuth();
  const { notifications, markNotificationRead } = useHospital();
  const navigate = useNavigate();
  const [selectedBranch, setSelectedBranch] = useState(HOSPITAL_BRANCHES[0].name);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showBranchDropdown, setShowBranchDropdown] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const unreadNotifications = notifications.filter((n) => !n.read);
  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="px-4 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onToggleMobileSidebar}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg md:hidden"
              title="Toggle Menu Drawer"
            >
              <FaBars className="text-lg" />
            </button>
            <Link to="/dashboard" className="flex items-center space-x-2 text-teal-700">
              <img
                src="/logo.jpg"
                alt="Vishnu Hospital Logo"
                className="w-10 h-10 object-contain rounded-xl border border-slate-100 shadow-xs"
              />
              <div>
                <h1 className="font-bold text-lg leading-tight text-slate-800">VISHNU HOSPITAL</h1>
                <p className="text-xs text-teal-600 font-medium hidden sm:block">Management & Healthcare Portal</p>
              </div>
            </Link>
            <Link
              to="/landing"
              className="hidden xl:flex items-center space-x-1 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-2.5 py-1 rounded-lg transition-all"
              title="View Public Hospital Website"
            >
              <span>Public Website</span>
            </Link>
            <div className="relative hidden md:block border-l border-slate-200 pl-4">
              <button
                onClick={() => setShowBranchDropdown(!showBranchDropdown)}
                className="flex items-center space-x-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all"
              >
                <FaMapMarkerAlt className="text-teal-600" />
                <span className="truncate max-w-[200px]">{selectedBranch}</span>
                <FaChevronDown className="text-slate-400 text-[10px]" />
              </button>
              {showBranchDropdown && (
                <div className="absolute top-full left-4 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
                  <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Select Hospital Branch
                  </div>
                  {HOSPITAL_BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        setSelectedBranch(b.name);
                        setShowBranchDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs hover:bg-teal-50 flex items-center justify-between ${
                        selectedBranch === b.name ? 'text-teal-700 font-semibold bg-teal-50/50' : 'text-slate-700'
                      }`}
                    >
                      <span>{b.name}</span>
                      {selectedBranch === b.name && <FaUserCheck className="text-teal-600 text-xs" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-500 hover:text-teal-700 hover:bg-slate-100 rounded-full transition-all"
                title="Notification Center"
              >
                <FaBell className="text-lg" />
                {unreadNotifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white font-bold text-[9px] rounded-full flex items-center justify-center ring-2 ring-white">
                    {unreadNotifications.length}
                  </span>
                )}
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <h4 className="font-semibold text-xs text-slate-800">Notification Center</h4>
                    <button
                      onClick={() => {
                        setShowNotifications(false);
                        navigate('/notifications');
                      }}
                      className="text-[10px] font-bold text-teal-600 hover:underline"
                    >
                      View All &rarr;
                    </button>
                  </div>
                  <div className="divide-y divide-slate-50 max-h-64 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.slice(0, 4).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={`p-3 hover:bg-slate-50 text-xs cursor-pointer transition-colors ${
                            !n.read ? 'bg-teal-50/40 font-semibold' : ''
                          }`}
                        >
                          <p className="text-slate-800 text-xs leading-tight">{n.title}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{n.date}</p>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-xs text-slate-400">No notifications</div>
                    )}
                  </div>
                </div>
              )}
            </div>
            {user && (
              <div className="flex items-center space-x-3 border-l border-slate-200 pl-3">
                <button
                  onClick={() => setShowProfileModal(true)}
                  className="flex items-center space-x-2.5 p-1 rounded-xl hover:bg-slate-100 transition-all text-left group"
                  title="Click to view full user account details"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-teal-500/30 group-hover:ring-teal-500 transition-all"
                  />
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-slate-800 leading-none group-hover:text-teal-700 transition-colors">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-teal-600 font-semibold mt-0.5">{currentRole}</p>
                  </div>
                </button>
                <button
                  onClick={() => {
                    logout('Logged out successfully.');
                    navigate('/');
                  }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                  title="Logout and Return to Home Page"
                >
                  <FaSignOutAlt className="text-base" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <UserProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
    </>
  );
};
export default Navbar;