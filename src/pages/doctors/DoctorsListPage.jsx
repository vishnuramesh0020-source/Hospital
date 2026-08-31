import React, { useState } from 'react';
import { useHospital, useAuth } from '../../context';
import StatusBadge from '../../components/common/StatusBadge';
import DoctorFormModal from './DoctorFormModal';
import { useNavigate } from 'react-router-dom';
import {
  FaUserPlus,
  FaSearch,
  FaFilter,
  FaClock,
  FaRupeeSign,
  FaEye,
  FaEdit,
  FaTrashAlt,
  FaAward,
} from 'react-icons/fa';
const DoctorsListPage = () => {
  const { doctors, deleteDoctor } = useHospital();
  const { currentRole } = useAuth();
  const navigate = useNavigate();
  const isPatientRole = currentRole === 'Patient';
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.qualification.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = deptFilter ? doc.department === deptFilter : true;
    return matchesSearch && matchesDept;
  });
  const handleEdit = (doc) => {
    if (isPatientRole) return;
    setSelectedDoctor(doc);
    setIsFormOpen(true);
  };
  const handleDelete = (id) => {
    if (isPatientRole) return;
    if (window.confirm(`Are you sure you want to remove doctor record #${id}?`)) {
      deleteDoctor(id);
    }
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Medical Specialists & Doctors</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isPatientRole
              ? 'Find specialist doctors, view qualifications, and check consultation fee schedules'
              : 'Manage hospital medical staff, department availability, and consultation fee schedules'}
          </p>
        </div>
        {!isPatientRole && (
          <button
            onClick={() => {
              setSelectedDoctor(null);
              setIsFormOpen(true);
            }}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20 transition-all"
          >
            <FaUserPlus />
            <span>Add New Doctor</span>
          </button>
        )}
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <FaSearch className="absolute left-3.5 top-3 text-slate-400 text-xs" />
          <input
            type="text"
            placeholder="Search by doctor name or qualification..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          />
        </div>
        <div className="flex items-center space-x-2">
          <FaFilter className="text-slate-400 text-xs" />
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none"
          >
            <option value="">All Departments</option>
            <option value="General Medicine & Surgery">General Medicine & Surgery</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Neurology">Neurology</option>
            <option value="Orthopedics">Orthopedics</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={doc.profileImage}
                      alt={doc.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-4 ring-teal-500/20 group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                        {doc.department}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm mt-1">{doc.name}</h3>
                      <p className="text-[11px] text-slate-400 font-medium">{doc.qualification}</p>
                    </div>
                  </div>
                  <StatusBadge status={doc.status} />
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                  <p className="flex items-center space-x-2">
                    <FaAward className="text-amber-500 shrink-0" />
                    <span><strong className="text-slate-800">Experience:</strong> {doc.experience}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <FaRupeeSign className="text-emerald-600 shrink-0" />
                    <span><strong className="text-slate-800">Consultation Fee:</strong> ₹{doc.consultationFee}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <FaClock className="text-blue-500 shrink-0" />
                    <span className="text-[11px] truncate">{doc.availability}</span>
                  </p>
                </div>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400">{doc.id}</span>
                <div className="flex space-x-1">
                  <button
                    onClick={() => navigate(`/doctors/${doc.id}`)}
                    className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg text-xs"
                    title="View Profile"
                  >
                    <FaEye />
                  </button>
                  {!isPatientRole && (
                    <>
                      <button
                        onClick={() => handleEdit(doc)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg text-xs"
                        title="Edit Doctor"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg text-xs"
                        title="Delete Doctor"
                      >
                        <FaTrashAlt />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white p-8 rounded-3xl border border-slate-100 text-center text-slate-400 text-xs">
            No doctors found matching criteria.
          </div>
        )}
      </div>
      {!isPatientRole && (
        <DoctorFormModal
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          initialDoctor={selectedDoctor}
        />
      )}
    </div>
  );
};
export default DoctorsListPage;