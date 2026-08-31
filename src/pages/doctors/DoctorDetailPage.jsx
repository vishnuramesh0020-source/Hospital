import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useHospital } from '../../context';
import StatusBadge from '../../components/common/StatusBadge';
import { FaArrowLeft, FaPhoneAlt, FaEnvelope, FaClock, FaAward, FaRupeeSign, FaCalendarCheck } from 'react-icons/fa';
const DoctorDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors } = useHospital();
  const doctor = doctors.find((d) => d.id === id) || doctors[0];
  if (!doctor) return null;
  return (
    <div className="space-y-6 pb-8">
      <button
        onClick={() => navigate('/doctors')}
        className="flex items-center space-x-2 text-xs font-semibold text-slate-600 hover:text-teal-700 transition-colors"
      >
        <FaArrowLeft />
        <span>Back to Doctors Directory</span>
      </button>
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-6">
          <img
            src={doctor.profileImage}
            alt={doctor.name}
            className="w-28 h-28 rounded-full object-cover ring-4 ring-teal-500/20 shadow-md mb-3"
          />
          <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full uppercase tracking-wider">
            {doctor.department}
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 mt-2">{doctor.name}</h2>
          <p className="text-xs text-slate-500 font-medium">{doctor.qualification}</p>
          <div className="mt-4">
            <StatusBadge status={doctor.status} />
          </div>
          <div className="mt-6 w-full space-y-2 text-left text-xs text-slate-600 border-t border-slate-100 pt-4">
            <p className="flex items-center space-x-2">
              <FaPhoneAlt className="text-teal-600 shrink-0" />
              <span>{doctor.mobile}</span>
            </p>
            <p className="flex items-center space-x-2">
              <FaEnvelope className="text-teal-600 shrink-0" />
              <span className="truncate">{doctor.email}</span>
            </p>
          </div>
        </div>
        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
              <FaAward className="text-amber-500 text-xl mx-auto mb-1" />
              <p className="text-[10px] uppercase font-bold text-slate-400">Experience</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{doctor.experience}</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-center">
              <FaRupeeSign className="text-emerald-600 text-xl mx-auto mb-1" />
              <p className="text-[10px] uppercase font-bold text-emerald-600">Consultation Fee</p>
              <p className="text-sm font-extrabold text-emerald-800 mt-0.5">₹{doctor.consultationFee}</p>
            </div>
            <div className="bg-teal-50 p-4 rounded-2xl border border-teal-100 text-center">
              <FaCalendarCheck className="text-teal-600 text-xl mx-auto mb-1" />
              <p className="text-[10px] uppercase font-bold text-teal-600">OPD Status</p>
              <p className="text-xs font-bold text-teal-800 mt-1">Available Today</p>
            </div>
          </div>
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-2 mb-2">
              <FaClock className="text-teal-600" />
              <span>Weekly OPD & Consultation Hours</span>
            </h4>
            <p className="text-xs font-semibold text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
              {doctor.availability}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DoctorDetailPage;