import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context';
import { ROLES } from '../../config/rbacConfig';
import { FaLock, FaEnvelope, FaUserShield, FaUserMd, FaUserPlus, FaUser, FaEye, FaEyeSlash } from 'react-icons/fa';
const loginSchema = yup.object().shape({
  email: yup.string().email('Please enter a valid email address').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});
const LoginPage = () => {
  const { login, switchRole } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(ROLES.ADMIN);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: 'admin@vishnuhospital.com',
      password: 'admin123',
    },
  });
  const applyRolePreset = (role) => {
    setSelectedRole(role);
    if (role === ROLES.ADMIN) {
      setValue('email', 'admin@vishnuhospital.com');
      setValue('password', 'admin123');
    } else if (role === ROLES.DOCTOR) {
      setValue('email', 'dr.sunita@vishnuhospital.com');
      setValue('password', 'doctor123');
    } else if (role === ROLES.RECEPTIONIST) {
      setValue('email', 'reception@vishnuhospital.com');
      setValue('password', 'reception123');
    } else if (role === ROLES.PATIENT) {
      setValue('email', 'patient@example.com');
      setValue('password', 'patient123');
    }
  };
  const onSubmit = async (data) => {
    const res = await login(data.email, data.password);
    if (res.success) {
      switchRole(selectedRole);
      if (selectedRole === ROLES.PATIENT) {
        navigate('/appointments');
      } else {
        navigate('/dashboard');
      }
    }
  };
  return (
    <div className="min-h-screen bg-auth-logo flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 border border-slate-100 relative z-10">
        <div className="text-center mb-6">
          <img src="/logo.jpg" alt="Vishnu Hospital Logo" className="w-14 h-14 object-contain rounded-2xl mx-auto mb-2 shadow-lg border border-slate-100" />
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">VISHNU HOSPITAL</h2>
          <p className="text-xs text-slate-500 mt-1">Portal Authentication & Login</p>
        </div>
        <div className="mb-6">
          <label className="block text-[11px] font-extrabold uppercase text-slate-400 tracking-wider mb-2 text-center">
            Select Role to Authenticate
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { role: ROLES.PATIENT, label: 'Patient', icon: FaUser },
              { role: ROLES.DOCTOR, label: 'Doctor', icon: FaUserMd },
              { role: ROLES.RECEPTIONIST, label: 'Staff', icon: FaUserPlus },
              { role: ROLES.ADMIN, label: 'Admin', icon: FaUserShield },
            ].map((cfg) => {
              const Icon = cfg.icon;
              const isSelected = selectedRole === cfg.role;
              return (
                <button
                  key={cfg.role}
                  type="button"
                  onClick={() => applyRolePreset(cfg.role)}
                  className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                    isSelected
                      ? 'border-teal-500 bg-teal-50 text-teal-900 font-bold shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`text-base mb-1 ${isSelected ? 'text-teal-600' : 'text-slate-400'}`} />
                  <span className="text-[11px] leading-none">{cfg.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3.5 top-3 text-slate-400 text-sm" />
              <input
                type="email"
                {...register('email')}
                placeholder="user@vishnuhospital.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-xs focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:ring-teal-500/20 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-semibold text-slate-700">Password</label>
              <Link to="/forgot-password" className="text-[11px] font-semibold text-teal-600 hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-3 text-slate-400 text-sm" />
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                placeholder="••••••••"
                className={`w-full pl-10 pr-10 py-2.5 bg-slate-50 border rounded-xl text-xs focus:outline-none focus:ring-2 transition-all ${
                  errors.password
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:ring-teal-500/20 focus:border-teal-500'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
              </button>
            </div>
            {errors.password && <p className="text-[11px] text-rose-500 mt-1">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-teal-600/30 transition-all disabled:opacity-50 mt-2"
          >
            {isSubmitting ? 'Authenticating...' : `Sign In as ${selectedRole}`}
          </button>
        </form>
        <div className="mt-6 text-center text-xs text-slate-500 border-t border-slate-100 pt-4">
          Need a patient account?{' '}
          <Link to="/register" className="font-semibold text-teal-600 hover:underline">
            Register Patient Account
          </Link>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;