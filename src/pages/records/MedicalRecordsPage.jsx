import React, { useState } from 'react';
import { useHospital } from '../../context/HospitalContext';
import FileUploadModal from '../../components/common/FileUploadModal';
import {
  FaPlus,
  FaSearch,
  FaHeartbeat,
  FaSyringe,
  FaFilePdf,
  FaEdit,
  FaEye,
  FaPaperclip,
  FaFileUpload,
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
const MedicalRecordsPage = () => {
  const { medicalRecords, patients, doctors, saveMedicalRecord } = useHospital();
  const { user, currentRole } = useAuth();
  const isPatient = currentRole === 'Patient';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [recordDocs, setRecordDocs] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    doctorName: '',
    diagnosis: '',
    treatment: '',
    doctorNotes: '',
    allergies: '',
    previousVisits: '',
  });
  const [showAllRecords, setShowAllRecords] = useState(false);
  const userNameLower = user?.name ? user.name.toLowerCase() : '';
  const userEmailLower = user?.email ? user.email.toLowerCase() : '';
  const roleScopedRecords = (isPatient && !showAllRecords)
    ? medicalRecords.filter(
        (r) =>
          (userNameLower && r.patientName?.toLowerCase().includes(userNameLower)) ||
          (userEmailLower && r.patientEmail?.toLowerCase() === userEmailLower)
      )
    : medicalRecords;
  const filteredRecords = roleScopedRecords.filter((rec) => {
    return (
      rec.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.patientId.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });
  const handleOpenAdd = () => {
    setSelectedRecord(null);
    setRecordDocs([]);
    setFormData({
      patientId: patients[0]?.id || '',
      doctorName: doctors[0]?.name || '',
      diagnosis: '',
      treatment: '',
      doctorNotes: '',
      allergies: '',
      previousVisits: '',
    });
    setIsModalOpen(true);
  };
  const handleOpenEdit = (rec) => {
    setSelectedRecord(rec);
    setRecordDocs(rec.uploadedDocs || []);
    setFormData({
      patientId: rec.patientId,
      doctorName: rec.doctorName,
      diagnosis: rec.diagnosis,
      treatment: rec.treatment,
      doctorNotes: rec.doctorNotes,
      allergies: rec.allergies,
      previousVisits: rec.previousVisits,
    });
    setIsModalOpen(true);
  };
  const handleUploadComplete = (doc) => {
    setRecordDocs((prev) => [...prev, doc]);
    setShowUploadModal(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === formData.patientId) || patients[0];
    const payload = {
      ...formData,
      id: selectedRecord?.id,
      patientName: patient ? patient.name : 'Unknown Patient',
      uploadedDocs: recordDocs,
    };
    await saveMedicalRecord(payload);
    setIsModalOpen(false);
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Patient Medical Records</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Maintain complete medical history including diagnosis, treatment plans, allergies, notes, and documents
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20 transition-all"
        >
          <FaPlus />
          <span>Add Medical Record</span>
        </button>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <FaSearch className="absolute left-3.5 top-3 text-slate-400 text-xs" />
          <input
            type="text"
            placeholder="Search records by patient name, ID, or diagnosis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20"
          />
        </div>
        {isPatient && (
          <button
            onClick={() => setShowAllRecords(!showAllRecords)}
            className="px-3.5 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-bold border border-teal-200"
          >
            {showAllRecords ? 'Show My Records Only' : `View All Hospital Records (${medicalRecords.length})`}
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRecords.map((rec) => (
          <div key={rec.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                  {rec.id}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-1">{rec.patientName}</h3>
                <p className="text-[11px] text-slate-400">ID: {rec.patientId} • Record Date: {rec.date}</p>
              </div>
              <div className="flex space-x-1">
                <button
                  onClick={() => {
                    setSelectedRecord(rec);
                    setIsViewModalOpen(true);
                  }}
                  className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg text-xs"
                  title="View Record Details"
                >
                  <FaEye />
                </button>
                <button
                  onClick={() => handleOpenEdit(rec)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg text-xs"
                  title="Edit Medical Record"
                >
                  <FaEdit />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <div className="bg-rose-50/60 p-3 rounded-2xl border border-rose-100">
                <h4 className="text-xs font-bold text-rose-900 flex items-center space-x-1.5 mb-1">
                  <FaHeartbeat className="text-rose-600" />
                  <span>Diagnosis</span>
                </h4>
                <p className="text-xs text-slate-800 font-medium">{rec.diagnosis}</p>
              </div>
              <div className="bg-teal-50/60 p-3 rounded-2xl border border-teal-100">
                <h4 className="text-xs font-bold text-teal-900 flex items-center space-x-1.5 mb-1">
                  <FaSyringe className="text-teal-600" />
                  <span>Treatment Plan</span>
                </h4>
                <p className="text-xs text-slate-700">{rec.treatment}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-100">
                <span className="font-bold text-amber-900 text-[11px] block">Allergies:</span>
                <span className="text-slate-700">{rec.allergies || 'None recorded'}</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-700 text-[11px] block">Attending Doctor:</span>
                <span className="text-slate-800 font-medium">{rec.doctorName}</span>
              </div>
            </div>
            {rec.uploadedDocs && rec.uploadedDocs.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-600 flex items-center space-x-1 mb-1.5">
                  <FaPaperclip className="text-teal-600" />
                  <span>Medical Attachments ({rec.uploadedDocs.length})</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {rec.uploadedDocs.map((doc, idx) => (
                    <a
                      key={idx}
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-medium flex items-center space-x-1"
                    >
                      <FaFilePdf className="text-rose-500" />
                      <span className="truncate max-w-[120px]">{doc.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {selectedRecord ? `Update Medical Record (${selectedRecord.id})` : 'Add Patient Medical Record'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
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
                        {p.name} ({p.id})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Attending Doctor</label>
                  <select
                    value={formData.doctorName}
                    onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    required
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Clinical Diagnosis</label>
                <textarea
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  rows={2}
                  placeholder="Primary diagnosis, disease stage..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Treatment Plan & Procedures</label>
                <textarea
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  rows={2}
                  placeholder="Pharmacotherapy, surgeries, therapy details..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Doctor Clinical Notes</label>
                <textarea
                  value={formData.doctorNotes}
                  onChange={(e) => setFormData({ ...formData, doctorNotes: e.target.value })}
                  rows={2}
                  placeholder="Physician observations, vital parameters response..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Known Allergies</label>
                  <input
                    type="text"
                    value={formData.allergies}
                    onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                    placeholder="Penicillin, Pollen, Nuts..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Previous Visit Dates</label>
                  <input
                    type="text"
                    value={formData.previousVisits}
                    onChange={(e) => setFormData({ ...formData, previousVisits: e.target.value })}
                    placeholder="2026-05-12, 2026-07-04"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-800">Attach Document</span>
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(true)}
                    className="px-3 py-1 bg-teal-600 text-white text-[11px] font-semibold rounded-lg flex items-center space-x-1"
                  >
                    <FaFileUpload />
                    <span>Upload via Cloudinary</span>
                  </button>
                </div>
                {recordDocs.length > 0 ? (
                  <div className="space-y-1">
                    {recordDocs.map((d, idx) => (
                      <div key={idx} className="text-[11px] text-slate-700 bg-white p-2 rounded-lg border border-slate-200 truncate">
                        {d.name} ({d.size})
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400">No documents attached yet.</p>
                )}
              </div>
              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isViewModalOpen && selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 border border-slate-100 space-y-4">
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-2">
              Full Medical History & Record Details ({selectedRecord.id})
            </h3>
            <div className="space-y-3 text-xs">
              <p><strong>Patient:</strong> {selectedRecord.patientName} ({selectedRecord.patientId})</p>
              <p><strong>Attending Doctor:</strong> {selectedRecord.doctorName}</p>
              <p><strong>Record Date:</strong> {selectedRecord.date}</p>
              <div className="bg-rose-50 p-3 rounded-xl border border-rose-100">
                <strong className="text-rose-900 block mb-0.5">Diagnosis:</strong>
                <p className="text-slate-800">{selectedRecord.diagnosis}</p>
              </div>
              <div className="bg-teal-50 p-3 rounded-xl border border-teal-100">
                <strong className="text-teal-900 block mb-0.5">Treatment Plan:</strong>
                <p className="text-slate-800">{selectedRecord.treatment}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <strong className="text-slate-800 block mb-0.5">Doctor Notes:</strong>
                <p className="text-slate-700">{selectedRecord.doctorNotes}</p>
              </div>
              <p><strong>Allergies:</strong> {selectedRecord.allergies || 'None'}</p>
              <p><strong>Previous Visits:</strong> {selectedRecord.previousVisits || 'N/A'}</p>
            </div>
            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
      <FileUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadComplete={handleUploadComplete}
        title="Upload Medical Record File"
      />
    </div>
  );
};
export default MedicalRecordsPage;