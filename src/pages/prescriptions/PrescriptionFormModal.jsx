import React, { useState } from 'react';
import { useHospital } from '../../context';
import { FaTimes, FaPlus, FaTrashAlt } from 'react-icons/fa';
const PrescriptionFormModal = ({ isOpen, onClose, initialPrescription = null }) => {
  const { savePrescription, patients, doctors } = useHospital();
  const [formData, setFormData] = useState(initialPrescription || {
    patientId: patients[0]?.id || '',
    doctorName: doctors[0]?.name || '',
    doctorQualification: doctors[0]?.qualification || 'MD',
    patientAge: 42,
    patientGender: 'Male',
    medicines: [
      { name: 'Amlodipine 5mg', dosage: '1 Tablet', duration: '30 Days', instructions: 'Once daily after breakfast' }
    ],
    instructions: 'Follow low sodium diet and monitor blood pressure twice weekly.',
  });
  if (!isOpen) return null;
  const handleAddMedicine = () => {
    setFormData({
      ...formData,
      medicines: [
        ...formData.medicines,
        { name: '', dosage: '1 Tablet', duration: '7 Days', instructions: 'After meals' }
      ]
    });
  };
  const handleRemoveMedicine = (index) => {
    const updated = formData.medicines.filter((_, idx) => idx !== index);
    setFormData({ ...formData, medicines: updated });
  };
  const handleMedicineChange = (index, field, value) => {
    const updated = [...formData.medicines];
    updated[index][field] = value;
    setFormData({ ...formData, medicines: updated });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === formData.patientId) || patients[0];
    const payload = {
      ...formData,
      id: initialPrescription?.id,
      patientName: patient ? patient.name : 'Unknown Patient',
      patientAge: patient ? patient.age : formData.patientAge,
      patientGender: patient ? patient.gender : formData.patientGender,
    };
    const res = await savePrescription(payload);
    if (res.success) {
      onClose();
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 border border-slate-100 relative">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-800">
            {initialPrescription ? `Edit Prescription (${initialPrescription.id})` : 'Issue Digital RX Prescription'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100">
            <FaTimes />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Select Patient</label>
              <select
                value={formData.patientId}
                onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                required
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.gender}, {p.age} Yrs)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Prescribing Doctor</label>
              <select
                value={formData.doctorName}
                onChange={(e) => {
                  const doc = doctors.find(d => d.name === e.target.value);
                  setFormData({
                    ...formData,
                    doctorName: e.target.value,
                    doctorQualification: doc ? doc.qualification : 'MD',
                  });
                }}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                required
              >
                {doctors.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name} ({d.department})
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold text-slate-800">Medicines, Dosage & Duration</h4>
              <button
                type="button"
                onClick={handleAddMedicine}
                className="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1"
              >
                <FaPlus />
                <span>Add Medicine</span>
              </button>
            </div>
            <div className="space-y-3">
              {formData.medicines.map((med, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-teal-700">Medicine #{idx + 1}</span>
                    {formData.medicines.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMedicine(idx)}
                        className="text-rose-500 hover:text-rose-700 p-1 text-xs"
                      >
                        <FaTrashAlt />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="Medicine Name (e.g. Paracetamol 650mg)"
                      value={med.name}
                      onChange={(e) => handleMedicineChange(idx, 'name', e.target.value)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Dosage (e.g. 1 Tablet)"
                      value={med.dosage}
                      onChange={(e) => handleMedicineChange(idx, 'dosage', e.target.value)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g. 7 Days)"
                      value={med.duration}
                      onChange={(e) => handleMedicineChange(idx, 'duration', e.target.value)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Specific Timing / Directions (e.g. After meals, twice daily)"
                    value={med.instructions}
                    onChange={(e) => handleMedicineChange(idx, 'instructions', e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">General Dietary & Lifestyle Instructions</label>
            <textarea
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              rows={2}
              placeholder="Advice on diet, activity, follow-up date..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
          <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold"
            >
              {initialPrescription ? 'Update Prescription' : 'Issue Prescription'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default PrescriptionFormModal;