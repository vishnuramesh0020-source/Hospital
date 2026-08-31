import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import { emailService } from '../../services/emailService';
import { FaHospitalSymbol, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
const schema = yup.object().shape({
  email: yup.string().email('Valid email is required').required('Email is required'),
});
const ForgotPasswordPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = async (data) => {
    await emailService.sendEmailNotification(
      'Password Reset Link',
      data.email,
      'Staff Member',
      'Click the link to reset your Vishnu Hospital portal password: http://localhost:5173/reset-password?token=sample_token_889'
    );
    setSubmitted(true);
  };
  return (
    <div className="min-h-screen bg-auth-logo flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 border border-slate-100">
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-teal-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-2">
            <FaHospitalSymbol className="text-2xl" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Forgot Password</h2>
          <p className="text-xs text-slate-500 mt-1">
            Enter your email address to receive password recovery instructions.
          </p>
        </div>
        {!submitted ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Registered Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-3 text-slate-400 text-sm" />
                <input
                  type="email"
                  {...register('email')}
                  placeholder="doctor@vishnuhospital.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>
              {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-lg shadow-teal-600/30 transition-all"
            >
              {isSubmitting ? 'Sending Link...' : 'Send Reset Link'}
            </button>
          </form>
        ) : (
          <div className="text-center py-4 bg-teal-50 border border-teal-100 rounded-2xl p-4">
            <FaCheckCircle className="text-4xl text-teal-600 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-slate-800">Check Your Email Inbox</h4>
            <p className="text-xs text-slate-600 mt-1">
              We have dispatched password reset instructions to your registered email via EmailJS.
            </p>
            <Link
              to="/reset-password"
              className="inline-block mt-4 text-xs font-semibold text-teal-700 underline"
            >
              Proceed to Reset Password Screen &rarr;
            </Link>
          </div>
        )}
        <div className="mt-6 text-center text-xs text-slate-500 border-t border-slate-100 pt-3">
          <Link to="/login" className="font-semibold text-teal-600 hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
export default ForgotPasswordPage;