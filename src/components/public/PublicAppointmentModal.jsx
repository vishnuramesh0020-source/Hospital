import React, { useState } from 'react';
import { useHospital } from '../../context';
import {
  FaTimes,
  FaCalendarCheck,
  FaUserMd,
  FaClock,
  FaUser,
  FaPhoneAlt,
  FaCheckCircle,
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
const PublicAppointmentModal = ({ isOpen, onClose }) => {
  const { doctors, saveAppointment } = useHospital();
  const [formData, setFormData] = useState(() => ({
    patientName: '',
    mobile: '',
    email: '',
    doctorId: doctors[0]?.id || 'DOC-2001',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '10:00 AM',
    type: 'Routine Checkup',
    notes: '',
  }));
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  if (!isOpen) return null;
  const selectedDoctor = doctors.find((d) => d.id === formData.doctorId) || doctors[0];
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      patientName: formData.patientName,
      patientId: `PAT-${Date.now().toString().slice(-4)}`,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      department: selectedDoctor.department,
      date: formData.date,
      time: formData.time,
      type: formData.type,
      notes: formData.notes || 'Online Appointment Booking',
      status: 'Upcoming',
    };
    const res = await saveAppointment(payload);
    setLoading(false);
    if (res.success) {
      setConfirmedBooking(payload);
    }
  };
  const handleCloseAll = () => {
    setConfirmedBooking(null);
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-100 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleCloseAll}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 text-lg p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <FaTimes />
        </button>
        {!confirmedBooking ? (
          <>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-2 text-xl shadow-xs">
                <FaCalendarCheck />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">Book Appointment Online</h2>
              <p className="text-xs text-slate-500 mt-1">
                Fill in your appointment details to schedule a consultation with our specialist doctors
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Patient Full Name</label>
                  <div className="relative">
                    <FaUser className="absolute left-3.5 top-3 text-slate-400 text-xs" />
                    <input
                      type="text"
                      required
                      placeholder="Rajesh Sharma"
                      value={formData.patientName}
                      onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
                  <div className="relative">
                    <FaPhoneAlt className="absolute left-3.5 top-3 text-slate-400 text-xs" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Select Specialist Doctor</label>
                <div className="relative">
                  <FaUserMd className="absolute left-3.5 top-3 text-slate-400 text-xs" />
                  <select
                    value={formData.doctorId}
                    onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} — {d.department} (Fee: ₹{d.consultationFee})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Appointment Date</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Visit Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <option value="Routine Checkup">Routine Checkup</option>
                    <option value="Consultation">Specialist Consultation</option>
                    <option value="Follow-up">Follow-up Visit</option>
                    <option value="Emergency Consultation">Emergency Consultation</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center space-x-1">
                  <FaClock className="text-teal-600" />
                  <span>Choose Available Time Slot</span>
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-36 overflow-y-auto p-1 bg-slate-50 border border-slate-200 rounded-2xl">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setFormData({ ...formData, time: slot })}
                      className={`py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                        formData.time === slot
                          ? 'bg-teal-600 text-white shadow-xs'
                          : 'bg-white text-slate-700 hover:bg-teal-50 border border-slate-200'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Health Symptoms / Concern Notes</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Chest tightness, blood pressure check, routine follow up..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-teal-600/25 transition-all mt-4"
              >
                <FaCalendarCheck />
                <span>Confirm Appointment Booking</span>
              </button>
            </form>
          </>
        ) : (
          <div className="text-center space-y-4 py-2">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl shadow-xs">
              <FaCheckCircle />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">Appointment Confirmed!</h3>
              <p className="text-xs text-slate-500 mt-1">Your appointment has been successfully scheduled.</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Patient Name:</span>
                <span className="font-bold text-slate-900">{confirmedBooking.patientName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Doctor:</span>
                <span className="font-bold text-teal-700">{confirmedBooking.doctorName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Department:</span>
                <span className="font-semibold text-slate-800">{confirmedBooking.department}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Date & Time:</span>
                <span className="font-bold text-slate-900">{confirmedBooking.date} at {confirmedBooking.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Visit Type:</span>
                <span className="font-semibold text-indigo-700">{confirmedBooking.type}</span>
              </div>
            </div>
            <button
              onClick={handleCloseAll}
              className="w-full py-3 bg-teal-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-teal-600/20"
            >
              Done & Return to Homepage
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default PublicAppointmentModal;