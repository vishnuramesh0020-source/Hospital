import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context';
import { ROLES } from '../../config/rbacConfig';
import { FaHospitalSymbol, FaUser, FaEnvelope, FaLock, FaInfoCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
const registerSchema = yup.object().shape({
  fullName: yup.string().min(3, 'Full name must be at least 3 characters').required('Full name is required'),
  email: yup.string().email('Please enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required'),
});
const RegisterPage = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });
  const onSubmit = async (data) => {
    const res = await registerUser({ ...data, role: ROLES.PATIENT });
    if (res.success) {
      navigate('/dashboard');
    }
  };
  return (
    <div className="min-h-screen bg-auth-logo flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 border border-slate-100 relative z-10">
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-teal-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg shadow-teal-600/30">
            <FaHospitalSymbol className="text-2xl" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Patient Account Registration</h2>
          <p className="text-xs text-slate-500 mt-1">Vishnu Hospital Patient Care Portal</p>
        </div>
        <div className="bg-teal-50 border border-teal-200 p-3 rounded-2xl flex items-start space-x-2 text-xs text-teal-900 mb-4">
          <FaInfoCircle className="text-teal-600 text-base shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px]">
            Public registration creates a <strong>Patient Account</strong>. Doctor, Receptionist, and Staff accounts are created exclusively by the Hospital Admin.
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <div className="relative">
              <FaUser className="absolute left-3.5 top-3 text-slate-400 text-sm" />
              <input
                type="text"
                {...register('fullName')}
                placeholder="Rajesh Sharma"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
            {errors.fullName && <p className="text-[11px] text-rose-500 mt-1">{errors.fullName.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3.5 top-3 text-slate-400 text-sm" />
              <input
                type="email"
                {...register('email')}
                placeholder="patient@example.com"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
            {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-3 text-slate-400 text-sm" />
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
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
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm Password</label>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-3 text-slate-400 text-sm" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                {...register('confirmPassword')}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                title={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-[11px] text-rose-500 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-teal-600/30 transition-all disabled:opacity-50 mt-2"
          >
            {isSubmitting ? 'Creating Patient Account...' : 'Register Patient Account'}
          </button>
        </form>
        <div className="mt-5 text-center text-xs text-slate-500 border-t border-slate-100 pt-3">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-teal-600 hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;