import React from 'react';
import { useAuth } from '../../context';
import { useNavigate } from 'react-router-dom';
import {
  FaTimes,
  FaUserShield,
  FaUserMd,
  FaUserPlus,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaBuilding,
  FaIdBadge,
  FaCheckCircle,
  FaSignOutAlt,
  FaShieldAlt,
} from 'react-icons/fa';
const UserProfileModal = ({ isOpen, onClose }) => {
  const { user, currentRole, logout } = useAuth();
  const navigate = useNavigate();
  if (!isOpen || !user) return null;
  const roleIcons = {
    Admin: FaUserShield,
    Doctor: FaUserMd,
    Receptionist: FaUserPlus,
    Patient: FaUser,
  };
  const IconComponent = roleIcons[currentRole] || FaUserShield;
  const handleLogout = () => {
    onClose();
    logout('Logged out successfully.');
    navigate('/');
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-100 relative overflow-hidden font-sans">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 text-lg p-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <FaTimes />
        </button>
        <div className="flex items-center space-x-4 border-b border-slate-100 pb-6 mb-6">
          <div className="relative">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200'}
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-teal-500/20 shadow-md"
            />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] text-white" title="Active Online">
              ✓
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-extrabold text-slate-900">{user.name}</h3>
              <span className="px-2.5 py-0.5 bg-teal-50 text-teal-700 text-[10px] font-bold rounded-full border border-teal-200">
                {currentRole}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center space-x-1.5">
              <FaIdBadge className="text-slate-400" />
              <span>User ID: <strong>{user.id || 'USR-2026-8801'}</strong></span>
            </p>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center space-x-1">
              <FaCheckCircle className="text-emerald-500" />
              <span>Account Status: Verified & Active</span>
            </p>
          </div>
        </div>
        <div className="space-y-4 mb-6">
          <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Full Account Details</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3">
              <div className="w-8 h-8 bg-teal-100 text-teal-700 rounded-xl flex items-center justify-center shrink-0">
                <FaEnvelope />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] text-slate-400 font-semibold">Email Address</p>
                <p className="font-bold text-slate-800 truncate">{user.email || 'user@vishnuhospital.com'}</p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center shrink-0">
                <IconComponent />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-semibold">Access Level / Role</p>
                <p className="font-bold text-slate-800">{currentRole} Portal</p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3">
              <div className="w-8 h-8 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <FaPhoneAlt />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-semibold">Phone / Extension</p>
                <p className="font-bold text-slate-800">+91 98765 43210</p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center shrink-0">
                <FaBuilding />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-semibold">Department</p>
                <p className="font-bold text-slate-800">
                  {currentRole === 'Doctor' ? 'Cardiology & Internal Medicine' : currentRole === 'Admin' ? 'Medical Administration' : 'Patient Services'}
                </p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3">
              <div className="w-8 h-8 bg-rose-100 text-rose-700 rounded-xl flex items-center justify-center shrink-0">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-semibold">Assigned Hospital Branch</p>
                <p className="font-bold text-slate-800">Vishnu Main - Indiranagar</p>
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center space-x-3">
              <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
                <FaShieldAlt />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-semibold">Security Clearance</p>
                <p className="font-bold text-slate-800">2FA Verified Access</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              navigate('/dashboard');
            }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all"
          >
            My Dashboard
          </button>
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-rose-600/25 flex items-center space-x-2 transition-all"
          >
            <FaSignOutAlt />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};
export default UserProfileModal;