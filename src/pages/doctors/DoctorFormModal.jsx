import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useHospital } from '../../context';
import FileUploadModal from '../../components/common/FileUploadModal';
import { FaTimes, FaCamera } from 'react-icons/fa';
const doctorSchema = yup.object().shape({
  name: yup.string().min(3, 'Doctor Name is required').required('Doctor Name is required'),
  department: yup.string().required('Department selection required'),
  qualification: yup.string().required('Qualification required'),
  experience: yup.string().required('Experience required'),
  consultationFee: yup.number().typeError('Fee must be a number').positive('Fee must be positive').required('Consultation fee required'),
  mobile: yup.string().required('Mobile number required'),
  email: yup.string().email('Valid email required').required('Email required'),
  availability: yup.string().required('Availability hours required'),
});
const DoctorFormModal = ({ isOpen, onClose, initialDoctor = null }) => {
  const { saveDoctor } = useHospital();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [profileImage, setProfileImage] = useState(
    initialDoctor?.profileImage ||
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300'
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(doctorSchema),
    defaultValues: initialDoctor || {
      department: 'Cardiology',
      consultationFee: 1000,
    },
  });
  if (!isOpen) return null;
  const handleImageUploadComplete = (res) => {
    setProfileImage(res.url);
    setShowUploadModal(false);
  };
  const onSubmit = async (data) => {
    const payload = {
      ...data,
      id: initialDoctor?.id,
      profileImage,
      status: initialDoctor?.status || 'Active',
    };
    const res = await saveDoctor(payload);
    if (res.success) {
      onClose();
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 border border-slate-100 relative">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-800">
            {initialDoctor ? `Edit Doctor Details (${initialDoctor.id})` : 'Add New Doctor to Staff'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100">
            <FaTimes />
          </button>
        </div>
        <div className="mt-4 flex flex-col items-center">
          <div className="relative group cursor-pointer" onClick={() => setShowUploadModal(true)}>
            <img
              src={profileImage}
              alt="Doctor Avatar"
              className="w-20 h-20 rounded-full object-cover ring-4 ring-teal-500/20 shadow-md"
            />
            <div className="absolute inset-0 bg-slate-900/40 rounded-full flex items-center justify-center text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              <FaCamera className="text-lg" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowUploadModal(true)}
            className="mt-2 text-xs font-semibold text-teal-600 hover:underline"
          >
            Upload Photo via Cloudinary
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Doctor Name</label>
              <input
                type="text"
                {...register('name')}
                placeholder="Dr. Vishnu"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.name && <p className="text-[11px] text-rose-500 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
              <select
                {...register('department')}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-slate-700"
              >
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="General Surgery">General Surgery</option>
                <option value="Dermatology">Dermatology</option>
              </select>
              {errors.department && <p className="text-[11px] text-rose-500 mt-1">{errors.department.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Qualification Degrees</label>
              <input
                type="text"
                {...register('qualification')}
                placeholder="MD, DM (Cardiology), FACC"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.qualification && <p className="text-[11px] text-rose-500 mt-1">{errors.qualification.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Experience (Years)</label>
              <input
                type="text"
                {...register('experience')}
                placeholder="15 Years"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.experience && <p className="text-[11px] text-rose-500 mt-1">{errors.experience.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Consultation Fee (₹)</label>
              <input
                type="number"
                {...register('consultationFee')}
                placeholder="1200"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.consultationFee && (
                <p className="text-[11px] text-rose-500 mt-1">{errors.consultationFee.message}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Mobile</label>
              <input
                type="text"
                {...register('mobile')}
                placeholder="+91 98440 11223"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.mobile && <p className="text-[11px] text-rose-500 mt-1">{errors.mobile.message}</p>}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              {...register('email')}
              placeholder="dr.vishnu@vishnuhospital.com"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
            {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Availability Schedule & Timing</label>
            <input
              type="text"
              {...register('availability')}
              placeholder="Mon - Fri (09:00 AM - 04:00 PM)"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
            {errors.availability && <p className="text-[11px] text-rose-500 mt-1">{errors.availability.message}</p>}
          </div>
          <div className="flex justify-end space-x-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-xs"
            >
              {isSubmitting ? 'Saving...' : initialDoctor ? 'Update Doctor' : 'Add Doctor'}
            </button>
          </div>
        </form>
      </div>
      <FileUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadComplete={handleImageUploadComplete}
        title="Upload Doctor Profile Photo to Cloudinary"
      />
    </div>
  );
};
export default DoctorFormModal;