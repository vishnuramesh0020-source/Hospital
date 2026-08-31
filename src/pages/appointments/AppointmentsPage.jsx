import React, { useState } from 'react';
import { useAuth, useHospital } from '../../context';
import { ROLES } from '../../config/rbacConfig';
import StatusBadge from '../../components/common/StatusBadge';
import {
  FaCalendarPlus,
  FaCalendarAlt,
  FaCheck,
  FaTimes,
  FaUserMd,
  FaUserInjured,
  FaClock,
  FaHistory,
  FaBan,
} from 'react-icons/fa';
const TIME_SLOTS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
];
const AppointmentsPage = () => {
  const { appointments, patients, doctors, saveAppointment, rescheduleAppointment, updateAppointmentStatus } = useHospital();
  const { user, currentRole, hasPermission } = useAuth();
  const [activeTab, setActiveTab] = useState('Upcoming'); 
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    date: new Date().toISOString().split('T')[0],
    time: '10:00 AM',
    type: 'Routine Checkup',
    notes: '',
  });
  const [rescheduleData, setRescheduleData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '10:00 AM',
  });
  const isPatient = currentRole === ROLES.PATIENT || currentRole === 'Patient';
  const canBook = hasPermission('appointments', 'create');
  const canManageActions = !isPatient && hasPermission('appointments', 'update');
  const userNameLower = user?.name ? user.name.toLowerCase() : '';
  const userEmailLower = user?.email ? user.email.toLowerCase() : '';
  const roleScopedAppointments = isPatient
    ? appointments.filter(
        (a) =>
          (userNameLower && a.patientName?.toLowerCase().includes(userNameLower)) ||
          (userEmailLower && a.patientEmail?.toLowerCase() === userEmailLower)
      )
    : appointments;
  const filteredAppointments = roleScopedAppointments.filter((apt) => {
    const status = apt.status?.toLowerCase() || '';
    if (activeTab === 'Upcoming') {
      return status === 'upcoming' || status === 'confirmed' || status === 'pending';
    }
    if (activeTab === 'Completed') {
      return status === 'completed';
    }
    if (activeTab === 'Cancelled') {
      return status === 'cancelled';
    }
    return true;
  });
  const handleBook = async (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === formData.patientId) || patients[0];
    const doctor = doctors.find((d) => d.id === formData.doctorId) || doctors[0];
    const payload = {
      ...formData,
      patientName: patient ? patient.name : 'Unknown Patient',
      doctorName: doctor ? doctor.name : 'Unknown Doctor',
      department: doctor ? doctor.department : 'General',
      status: 'Upcoming',
    };
    await saveAppointment(payload);
    setIsBookModalOpen(false);
  };
  const handleRescheduleSubmit = async (e) => {
    e.preventDefault();
    if (!rescheduleTarget) return;
    await rescheduleAppointment(rescheduleTarget.id, rescheduleData.date, rescheduleData.time);
    setRescheduleTarget(null);
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Appointment Booking & Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Book consultations, select doctors and time slots, reschedule visits, and dispatch notifications
          </p>
        </div>
        {canBook && (
          <button
            onClick={() => setIsBookModalOpen(true)}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20 transition-all"
          >
            <FaCalendarPlus />
            <span>Book Appointment</span>
          </button>
        )}
      </div>
      <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-xs flex space-x-2 w-fit">
        <button
          onClick={() => setActiveTab('Upcoming')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'Upcoming'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FaCalendarAlt />
          <span>Upcoming ({appointments.filter(a => ['upcoming', 'confirmed', 'pending'].includes(a.status?.toLowerCase())).length})</span>
        </button>
        <button
          onClick={() => setActiveTab('Completed')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'Completed'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FaHistory />
          <span>Completed ({appointments.filter(a => a.status?.toLowerCase() === 'completed').length})</span>
        </button>
        <button
          onClick={() => setActiveTab('Cancelled')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'Cancelled'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FaBan />
          <span>Cancelled ({appointments.filter(a => a.status?.toLowerCase() === 'cancelled').length})</span>
        </button>
      </div>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
              <tr>
                <th className="p-4">APT ID</th>
                <th className="p-4">Patient</th>
                <th className="p-4">Doctor & Specialty</th>
                <th className="p-4">Scheduled Date & Time</th>
                <th className="p-4">Type</th>
                <th className="p-4">Status</th>
                {!isPatient && <th className="p-4 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono font-bold text-teal-700">{apt.id}</td>
                    <td className="p-4 font-semibold text-slate-800">
                      <div className="flex items-center space-x-2">
                        <FaUserInjured className="text-teal-600 shrink-0" />
                        <span>{apt.patientName}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800 flex items-center space-x-1.5">
                        <FaUserMd className="text-blue-600 shrink-0" />
                        <span>{apt.doctorName}</span>
                      </p>
                      <p className="text-[10px] text-slate-400">{apt.department}</p>
                    </td>
                    <td className="p-4 text-slate-700">
                      <p className="font-semibold flex items-center space-x-1">
                        <FaClock className="text-teal-600" />
                        <span>{apt.date} at {apt.time}</span>
                      </p>
                    </td>
                    <td className="p-4 text-slate-600">{apt.type}</td>
                    <td className="p-4">
                      <StatusBadge status={apt.status} />
                    </td>
                    {!isPatient && (
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {canManageActions && apt.status?.toLowerCase() !== 'cancelled' && apt.status?.toLowerCase() !== 'completed' && (
                            <button
                              onClick={() => {
                                setRescheduleTarget(apt);
                                setRescheduleData({ date: apt.date, time: apt.time });
                              }}
                              className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-xs font-semibold transition-colors"
                            >
                              Reschedule
                            </button>
                          )}
                          {canManageActions && apt.status?.toLowerCase() !== 'completed' && apt.status?.toLowerCase() !== 'cancelled' && (
                            <button
                              onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                              className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg text-xs"
                              title="Mark Completed"
                            >
                              <FaCheck />
                            </button>
                          )}
                          {canManageActions && apt.status?.toLowerCase() !== 'cancelled' && apt.status?.toLowerCase() !== 'completed' && (
                            <button
                              onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                              className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs"
                              title="Cancel Appointment"
                            >
                              <FaTimes />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={isPatient ? 6 : 7} className="p-8 text-center text-slate-400 text-xs">
                    No {activeTab.toLowerCase()} appointments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">Book New Consultation Appointment</h3>
            <form onSubmit={handleBook} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Select Patient</label>
                <select
                  required
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="">-- Choose Patient --</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.id}) - {p.gender}, {p.age} Yrs
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Select Doctor</label>
                <select
                  required
                  value={formData.doctorId}
                  onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="">-- Choose Specialist --</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} - {d.department} (Fee: ₹{d.consultationFee})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Consultation Date</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Visit Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="Routine Checkup">Routine Checkup</option>
                  <option value="Consultation">Specialist Consultation</option>
                  <option value="Follow-up">Follow-up Visit</option>
                  <option value="Emergency Consultation">Emergency Consultation</option>
                </select>
              </div>
              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold shadow-md shadow-teal-600/20"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-1">
              Reschedule Appointment ({rescheduleTarget.id})
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Patient: <strong>{rescheduleTarget.patientName}</strong> | Doctor: {rescheduleTarget.doctorName}
            </p>
            <form onSubmit={handleRescheduleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">New Date</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={rescheduleData.date}
                  onChange={(e) => setRescheduleData({ ...rescheduleData, date: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">New Time Slot</label>
                <select
                  value={rescheduleData.time}
                  onChange={(e) => setRescheduleData({ ...rescheduleData, time: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setRescheduleTarget(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 text-white rounded-xl text-xs font-semibold shadow-md shadow-amber-600/20"
                >
                  Confirm Reschedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AppointmentsPage;