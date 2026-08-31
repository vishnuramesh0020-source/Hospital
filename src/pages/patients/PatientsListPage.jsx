import React, { useState } from 'react';
import { useAuth, useHospital } from '../../context';
import StatusBadge from '../../components/common/StatusBadge';
import PatientFormModal from './PatientFormModal';
import { useNavigate } from 'react-router-dom';
import {
  FaUserPlus,
  FaSearch,
  FaFilter,
  FaEye,
  FaEdit,
  FaTrashAlt,
  FaSort,
} from 'react-icons/fa';
const PatientsListPage = () => {
  const { patients, deletePatient } = useHospital();
  const { user, currentRole } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [bloodFilter, setBloodFilter] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showAllDirectory, setShowAllDirectory] = useState(false);
  const isPatientRole = currentRole === 'Patient';
  const myPatientRecord = isPatientRole
    ? patients.find(
        (p) =>
          (p.email && user?.email && p.email.toLowerCase() === user.email.toLowerCase()) ||
          (p.name && user?.name && p.name.toLowerCase().includes(user.name.toLowerCase()))
      ) || {
        id: 'PAT-1001',
        name: user?.name || 'Rajesh Sharma',
        email: user?.email || 'rajesh.sharma@example.com',
        age: 42,
        gender: 'Male',
        bloodGroup: 'O+',
        mobile: '+91 98765 43210',
        address: 'Bangalore, India',
        status: 'Active',
        profileImage: user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        medicalHistory: 'Hypertension',
        allergies: 'Penicillin',
        insuranceDetails: 'Star Health Insurance',
      }
    : null;
  const roleScopedPatients = (isPatientRole && !showAllDirectory) ? [myPatientRecord] : patients;
  const filteredPatients = roleScopedPatients.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.mobile.includes(searchQuery);
    const matchesGender = genderFilter ? p.gender === genderFilter : true;
    const matchesBlood = bloodFilter ? p.bloodGroup === bloodFilter : true;
    return matchesSearch && matchesGender && matchesBlood;
  });
  const sortedPatients = [...filteredPatients].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });
  const totalPages = Math.ceil(sortedPatients.length / itemsPerPage) || 1;
  const paginatedPatients = sortedPatients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };
  const handleEdit = (p) => {
    if (isPatientRole) return;
    setSelectedPatient(p);
    setIsFormOpen(true);
  };
  const handleDelete = (id) => {
    if (isPatientRole) return;
    if (window.confirm(`Are you sure you want to delete patient record #${id}?`)) {
      deletePatient(id);
    }
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            {isPatientRole ? 'My Personal Clinical Record' : 'Patient Directory & Records'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isPatientRole
              ? 'View your personal patient profile, medical history, and clinical documentation'
              : 'Manage comprehensive clinical records, insurance details, and patient history'}
          </p>
        </div>
        {!isPatientRole && (
          <button
            onClick={() => {
              setSelectedPatient(null);
              setIsFormOpen(true);
            }}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20 transition-all"
          >
            <FaUserPlus />
            <span>Register Patient</span>
          </button>
        )}
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <FaSearch className="absolute left-3.5 top-3 text-slate-400 text-xs" />
          <input
            type="text"
            placeholder="Search patient by name, ID (e.g. PAT-1001), or mobile..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          />
        </div>
        <div className="flex items-center space-x-2">
          <FaFilter className="text-slate-400 text-xs" />
          <select
            value={genderFilter}
            onChange={(e) => {
              setGenderFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none"
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <select
            value={bloodFilter}
            onChange={(e) => {
              setBloodFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none"
          >
            <option value="">All Blood Groups</option>
            <option value="O+">O+</option>
            <option value="B+">B+</option>
            <option value="A+">A+</option>
            <option value="AB+">AB+</option>
          </select>
          {isPatientRole && (
            <button
              onClick={() => setShowAllDirectory(!showAllDirectory)}
              className="px-3 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-bold border border-teal-200 shadow-2xs transition-all"
            >
              {showAllDirectory ? 'Show My Profile Only' : `View All Patients Directory (${patients.length})`}
            </button>
          )}
        </div>
      </div>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
              <tr>
                <th className="p-4">Patient Profile</th>
                <th className="p-4 cursor-pointer hover:text-slate-900" onClick={() => handleSort('id')}>
                  <div className="flex items-center space-x-1">
                    <span>Patient ID</span>
                    <FaSort />
                  </div>
                </th>
                <th className="p-4">Gender / Age</th>
                <th className="p-4">Blood Group</th>
                <th className="p-4">Contact & Address</th>
                <th className="p-4">Insurance Details</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedPatients.length > 0 ? (
                paginatedPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={p.profileImage}
                          alt={p.name}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-teal-500/20"
                        />
                        <div>
                          <p className="font-bold text-slate-900 text-xs">{p.name}</p>
                          <p className="text-[10px] text-slate-400">{p.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-bold text-teal-700">{p.id}</td>
                    <td className="p-4 text-slate-700">{p.gender}, {p.age} Yrs</td>
                    <td className="p-4 font-bold text-rose-600">{p.bloodGroup}</td>
                    <td className="p-4 max-w-[200px]">
                      <p className="font-semibold text-slate-800">{p.mobile}</p>
                      <p className="text-[10px] text-slate-400 truncate">{p.address}</p>
                    </td>
                    <td className="p-4 text-slate-600 text-[11px] max-w-[160px] truncate">
                      {p.insuranceDetails}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => navigate(`/patients/${p.id}`)}
                          className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-all"
                          title="View Details"
                        >
                          <FaEye className="text-sm" />
                        </button>
                        {!isPatientRole && (
                          <>
                            <button
                              onClick={() => handleEdit(p)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                              title="Edit Patient"
                            >
                              <FaEdit className="text-sm" />
                            </button>
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                              title="Delete Patient"
                            >
                              <FaTrashAlt className="text-sm" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400 text-xs">
                    No matching patient records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({sortedPatients.length} Patients)
          </span>
          <div className="flex space-x-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-50 font-medium"
            >
              Previous
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-50 font-medium"
            >
              Next
            </button>
          </div>
        </div>
      </div>
      {!isPatientRole && (
        <PatientFormModal
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          initialPatient={selectedPatient}
        />
      )}
    </div>
  );
};
export default PatientsListPage;