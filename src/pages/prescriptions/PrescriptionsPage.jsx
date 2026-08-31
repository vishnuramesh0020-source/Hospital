import React, { useState } from 'react';
import { useHospital } from '../../context/HospitalContext';
import PrescriptionFormModal from './PrescriptionFormModal';
import { FaUserMd, FaUserInjured, FaFilePdf, FaPlus, FaEdit, FaPaperPlane } from 'react-icons/fa';
import emailService from '../../services/emailService';
import { jsPDF } from 'jspdf';
import { useAuth } from '../../context/AuthContext';
const PrescriptionsPage = () => {
  const { prescriptions, patients } = useHospital();
  const { user, currentRole } = useAuth();
  const isPatient = currentRole === 'Patient';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [selectedPatientFilter, setSelectedPatientFilter] = useState('');
  const [showAllPrescriptions, setShowAllPrescriptions] = useState(false);
  const userNameLower = user?.name ? user.name.toLowerCase() : '';
  const userEmailLower = user?.email ? user.email.toLowerCase() : '';
  const roleScopedPrescriptions = (isPatient && !showAllPrescriptions)
    ? prescriptions.filter(
        (p) =>
          (userNameLower && p.patientName?.toLowerCase().includes(userNameLower)) ||
          (userEmailLower && p.patientEmail?.toLowerCase() === userEmailLower)
      )
    : prescriptions;
  const filteredPrescriptions = roleScopedPrescriptions.filter((p) => {
    return selectedPatientFilter
      ? p.patientId === selectedPatientFilter || p.patientName === selectedPatientFilter
      : true;
  });
  const handleEdit = (p) => {
    if (isPatient) return;
    setSelectedPrescription(p);
    setIsModalOpen(true);
  };
  const handleCreate = () => {
    if (isPatient) return;
    setSelectedPrescription(null);
    setIsModalOpen(true);
  };
  const handleSendEmail = (p) => {
    const patient = patients.find((pat) => pat.id === p.patientId || pat.name === p.patientName);
    const email = patient ? patient.email : 'patient@example.com';
    emailService.sendPrescriptionReady(p.patientName, email, p.doctorName);
  };
  const exportPDF = (p) => {
    const doc = new jsPDF();
    doc.setFillColor(13, 148, 136); 
    doc.rect(0, 0, 210, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('VISHNU HOSPITAL & HEALTHCARE CENTER', 14, 18);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('100 MG Road, Indiranagar, Bangalore | Emergency Helpline: +91 80 2345 6789', 14, 25);
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`Doctor: ${p.doctorName}`, 14, 42);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Qualification: ${p.doctorQualification || 'MD / MBBS'}`, 14, 48);
    doc.setFontSize(10);
    doc.text(`Prescription ID: ${p.id}`, 140, 42);
    doc.text(`Date: ${p.date}`, 140, 48);
    doc.setDrawColor(226, 232, 240);
    doc.line(14, 52, 196, 52);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`Patient Name: ${p.patientName}`, 14, 60);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Patient ID: ${p.patientId || 'N/A'} | Age/Gender: ${p.patientAge || '42'} Yrs / ${p.patientGender || 'Male'}`, 14, 66);
    doc.line(14, 70, 196, 70);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(13, 148, 136);
    doc.text('Rx', 14, 82);
    let startY = 92;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Medicine Name', 14, startY);
    doc.text('Dosage', 85, startY);
    doc.text('Duration', 140, startY);
    doc.setDrawColor(226, 232, 240);
    doc.line(14, startY + 3, 196, startY + 3);
    startY += 10;
    doc.setFont('helvetica', 'normal');
    (p.medicines || []).forEach((m) => {
      doc.text(String(m.name || ''), 14, startY);
      doc.text(String(m.dosage || ''), 85, startY);
      doc.text(String(m.duration || ''), 140, startY);
      startY += 8;
    });
    startY += 30;
    doc.line(140, startY, 196, startY);
    doc.setFontSize(9);
    doc.text('Doctor Signature / Stamp', 145, startY + 5);
    doc.save(`Prescription_${p.patientName.replace(/\s+/g, '_')}_${p.id}.pdf`);
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            {isPatient ? 'My Prescriptions' : 'Prescription Management & PDF Export'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isPatient
              ? 'View your active medications, dosage schedules, and download signed PDF clinical prescriptions'
              : 'Create and edit clinical prescriptions, view history per patient, and export PDF digital prescriptions'}
          </p>
        </div>
        {!isPatient && (
          <button
            onClick={handleCreate}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20"
          >
            <FaPlus />
            <span>Issue New Prescription</span>
          </button>
        )}
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2 text-xs">
          <span className="font-semibold text-slate-700">Filter History by Patient:</span>
          <select
            value={selectedPatientFilter}
            onChange={(e) => setSelectedPatientFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700"
          >
            <option value="">All Patients</option>
            {patients.map((pat) => (
              <option key={pat.id} value={pat.id}>
                {pat.name} ({pat.id})
              </option>
            ))}
          </select>
        </div>
        {isPatient && (
          <button
            onClick={() => setShowAllPrescriptions(!showAllPrescriptions)}
            className="px-3.5 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-bold border border-teal-200"
          >
            {showAllPrescriptions ? 'Show My Prescriptions Only' : `View All Hospital Prescriptions (${prescriptions.length})`}
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPrescriptions.length > 0 ? (
          filteredPrescriptions.map((p) => (
            <div key={p.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                    {p.id}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-1.5 mt-1">
                    <FaUserInjured className="text-teal-600 shrink-0" />
                    <span>{p.patientName}</span>
                  </h3>
                </div>
                <div className="flex space-x-1">
                  <button
                    onClick={() => exportPDF(p)}
                    className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-1 shadow-xs"
                    title="Export PDF Prescription"
                  >
                    <FaFilePdf />
                    <span>Export PDF</span>
                  </button>
                  {!isPatient && (
                    <button
                      onClick={() => handleEdit(p)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg text-xs"
                      title="Edit Prescription"
                    >
                      <FaEdit />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-xs text-slate-600 flex items-center space-x-1.5">
                <FaUserMd className="text-blue-600 shrink-0" />
                <span>Prescribed by: <strong>{p.doctorName}</strong> on {p.date}</span>
              </p>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-2">
                <h4 className="text-[11px] font-bold text-slate-700 uppercase">Medicines & Dosage Schedule</h4>
                {p.medicines.map((m, idx) => (
                  <div key={idx} className="bg-white p-2.5 rounded-xl border border-slate-200 text-xs flex justify-between items-start">
                    <div>
                      <strong className="text-slate-900">{m.name}</strong>
                      <p className="text-[10px] text-slate-500">{m.dosage} • {m.instructions}</p>
                    </div>
                    <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md h-fit">
                      {m.duration}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600 bg-amber-50/60 p-3 rounded-xl border border-amber-100 text-amber-900">
                <strong>Instructions:</strong> {p.instructions}
              </p>
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => handleSendEmail(p)}
                  className="text-[11px] text-teal-600 font-semibold flex items-center space-x-1 hover:underline"
                >
                  <FaPaperPlane />
                  <span>Send Email Alert</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white p-8 rounded-3xl border border-slate-100 text-center text-slate-400 text-xs">
            No prescriptions found.
          </div>
        )}
      </div>
      {!isPatient && (
        <PrescriptionFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialPrescription={selectedPrescription}
        />
      )}
    </div>
  );
};
export default PrescriptionsPage;