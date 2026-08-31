import React, { useState } from 'react';
import { useAuth } from '../../context';
import { ROLES } from '../../config/rbacConfig';
import { useNavigate } from 'react-router-dom';
import {
  FaTimes,
  FaUserShield,
  FaUserMd,
  FaUserPlus,
  FaUser,
  FaLock,
  FaEnvelope,
  FaUserCheck,
  FaInfoCircle,
  FaEye,
  FaEyeSlash,
} from 'react-icons/fa';
const AuthModal = ({ isOpen, onClose, initialRole = ROLES.PATIENT }) => {
  const { login, register, switchRole } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); 
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [formData, setFormData] = useState({
    email: 'admin@vishnuhospital.com',
    password: 'admin123',
    fullName: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  if (!isOpen) return null;
  const applyRolePreset = (role) => {
    setSelectedRole(role);
    setError('');
    if (role === ROLES.ADMIN) {
      setFormData({ email: 'admin@vishnuhospital.com', password: 'admin123', fullName: 'Dr. Vishnu', confirmPassword: '' });
    } else if (role === ROLES.DOCTOR) {
      setFormData({ email: 'dr.sunita@vishnuhospital.com', password: 'doctor123', fullName: 'Dr. Sunita Rao', confirmPassword: '' });
    } else if (role === ROLES.RECEPTIONIST) {
      setFormData({ email: 'reception@vishnuhospital.com', password: 'reception123', fullName: 'Priya Sharma', confirmPassword: '' });
    } else if (role === ROLES.PATIENT) {
      setFormData({ email: 'patient@example.com', password: 'patient123', fullName: 'Rajesh Sharma', confirmPassword: '' });
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await login(formData.email, formData.password);
        if (res.success) {
          switchRole(selectedRole);
          onClose();
          if (selectedRole === ROLES.PATIENT) {
            navigate('/appointments');
          } else {
            navigate('/dashboard');
          }
        } else {
          setError('Invalid email or password credentials.');
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match.');
          setLoading(false);
          return;
        }
        const res = await register({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          role: ROLES.PATIENT,
        });
        if (res.success) {
          switchRole(ROLES.PATIENT);
          onClose();
          navigate('/appointments');
        }
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  const roleConfigs = [
    { role: ROLES.PATIENT, label: 'Patient', icon: FaUser, description: 'Book appointments, view prescriptions & lab reports' },
    { role: ROLES.DOCTOR, label: 'Doctor', icon: FaUserMd, description: 'Manage patients, issue prescriptions & consultation notes' },
    { role: ROLES.RECEPTIONIST, label: 'Staff / Reception', icon: FaUserPlus, description: 'Patient registration, front-desk booking & billing' },
    { role: ROLES.ADMIN, label: 'Admin', icon: FaUserShield, description: 'Full hospital administration, user management & RBAC control' },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-100 relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 text-lg p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <FaTimes />
        </button>
        <div className="text-center mb-6">
          <img
            src="/logo.jpg"
            alt="Vishnu Hospital Logo"
            className="w-12 h-12 object-contain mx-auto rounded-2xl border border-slate-100 shadow-xs mb-2"
          />
          <h2 className="text-xl font-extrabold text-slate-900">Vishnu Hospital Portal Access</h2>
          <p className="text-xs text-slate-500 mt-1">Select your designated role to authenticate</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'login' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setSelectedRole(ROLES.PATIENT);
              setError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'register' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Register Patient Account
          </button>
        </div>
        {mode === 'login' ? (
          <div className="mb-6">
            <label className="block text-[11px] font-extrabold uppercase text-slate-400 tracking-wider mb-2">
              1. Select Designated Role Perspective
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {roleConfigs.map((cfg) => {
                const Icon = cfg.icon;
                const isSelected = selectedRole === cfg.role;
                return (
                  <button
                    key={cfg.role}
                    type="button"
                    onClick={() => applyRolePreset(cfg.role)}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/70 text-teal-900 ring-2 ring-teal-500/20 shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`text-base ${isSelected ? 'text-teal-600' : 'text-slate-400'}`} />
                      {isSelected && <FaUserCheck className="text-teal-600 text-xs" />}
                    </div>
                    <span className="text-xs font-bold mt-2 leading-tight">{cfg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-teal-50 border border-teal-200 p-3.5 rounded-2xl flex items-start space-x-2 text-xs text-teal-900 mb-4">
            <FaInfoCircle className="text-teal-600 text-base shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[11px]">
              Public registration creates a <strong>Patient Account</strong>. Doctor, Receptionist, and Staff accounts are created exclusively by the Hospital Admin inside the Admin Portal.
            </p>
          </div>
        )}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs font-semibold mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="Rajesh Sharma"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3.5 top-3 text-slate-400 text-xs" />
              <input
                type="email"
                required
                placeholder={mode === 'register' ? 'patient@example.com' : 'admin@vishnuhospital.com'}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-3 text-slate-400 text-xs" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-9 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}
              </button>
            </div>
          </div>
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm Password</label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-3 text-slate-400 text-xs" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-9 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                  title={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}
                </button>
              </div>
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-teal-600/25 transition-all mt-4"
          >
            {loading
              ? 'Authenticating...'
              : mode === 'login'
              ? `Sign In as ${selectedRole}`
              : 'Register Patient Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
export default AuthModal;