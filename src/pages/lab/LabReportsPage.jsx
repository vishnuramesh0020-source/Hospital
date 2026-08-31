import React, { useState } from 'react';
import { useHospital } from '../../context/HospitalContext';
import FileUploadModal from '../../components/common/FileUploadModal';
import StatusBadge from '../../components/common/StatusBadge';
import { jsPDF } from 'jspdf';
import {
  FaPlus,
  FaSearch,
  FaFilter,
  FaEye,
  FaCloudUploadAlt,
  FaDownload,
  FaTimes,
  FaFilePdf,
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const LabReportsPage = () => {
  const { labReports, patients, doctors, saveLabReport } = useHospital();
  const { user, currentRole } = useAuth();
  const isPatient = currentRole === 'Patient';
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewFile, setPreviewFile] = useState(null); 
  const [targetLabRecord, setTargetLabRecord] = useState(null);
  const [requestFormData, setRequestFormData] = useState({
    patientId: patients[0]?.id || '',
    testName: 'Complete Blood Count (CBC)',
    department: 'Pathology & Biochemistry',
    requestedBy: doctors[0]?.name || '',
  });
  const [showAllLabReports, setShowAllLabReports] = useState(false);
  const userNameLower = user?.name ? user.name.toLowerCase() : '';
  const userEmailLower = user?.email ? user.email.toLowerCase() : '';
  const roleScopedLabReports = (isPatient && !showAllLabReports)
    ? labReports.filter(
        (l) =>
          (userNameLower && l.patientName?.toLowerCase().includes(userNameLower)) ||
          (userEmailLower && l.patientEmail?.toLowerCase() === userEmailLower)
      )
    : labReports;
  const filteredReports = roleScopedLabReports.filter((lab) => {
    const matchesSearch =
      lab.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lab.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lab.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter ? lab.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const exportPDFReport = (lab) => {
    const doc = new jsPDF();
    doc.setFillColor(13, 148, 136);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('VISHNU HOSPITAL - LABORATORY DIAGNOSTICS', 14, 18);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('NABL Accredited Pathology & Imaging Center | Emergency Helpline: +91 80 2345 6789', 14, 26);
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`LAB TEST REPORT #${lab.id}`, 14, 46);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Report Date: ${lab.requestDate || lab.date || '2026-08-28'}`, 140, 44);
    doc.text(`Status: ${lab.status || 'Completed'}`, 140, 50);
    doc.line(14, 54, 196, 54);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`Patient Name: ${lab.patientName}`, 14, 62);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Patient ID: ${lab.patientId || 'PAT-1001'}`, 14, 68);
    doc.text(`Test Name: ${lab.testName}`, 14, 74);
    doc.text(`Department: ${lab.department || 'Biochemistry'}`, 14, 80);
    doc.text(`Requested By: ${lab.requestedBy || 'Dr. Sunita Rao'}`, 14, 86);
    doc.line(14, 90, 196, 90);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Diagnostic Findings & Summary', 14, 100);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(lab.resultSummary || 'Normal limits for requested diagnostic parameters.', 14, 108);
    doc.line(14, 120, 196, 120);
    doc.setFontSize(9);
    doc.text('Chief Pathologist Signature / Certified Digital Report Stamp', 120, 140);
    doc.save(`LabReport_${lab.patientName.replace(/\s+/g, '_')}_${lab.id}.pdf`);
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === requestFormData.patientId) || patients[0];
    const payload = {
      ...requestFormData,
      patientName: patient ? patient.name : 'Unknown Patient',
      status: 'Pending',
      requestDate: new Date().toISOString().split('T')[0],
    };
    await saveLabReport(payload);
    setIsRequestModalOpen(false);
  };
  const handleUploadComplete = async (uploadedFile) => {
    if (targetLabRecord) {
      const updated = {
        ...targetLabRecord,
        status: 'Completed',
        fileUrl: uploadedFile.url,
        fileType: uploadedFile.type,
        fileName: uploadedFile.name,
        uploadedAt: new Date().toISOString().split('T')[0],
      };
      await saveLabReport(updated);
    }
    setShowUploadModal(false);
    setTargetLabRecord(null);
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Laboratory Reports & Test Requests</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage pathology requests, upload PDF/image reports via Cloudinary, and preview before downloading
          </p>
        </div>
        <button
          onClick={() => setIsRequestModalOpen(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20"
        >
          <FaPlus />
          <span>Request New Lab Test</span>
        </button>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <FaSearch className="absolute left-3.5 top-3 text-slate-400 text-xs" />
          <input
            type="text"
            placeholder="Search by patient, test name, or lab ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20"
          />
        </div>
        <div className="flex items-center space-x-2">
          <FaFilter className="text-slate-400 text-xs" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          {isPatient && (
            <button
              onClick={() => setShowAllLabReports(!showAllLabReports)}
              className="px-3.5 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-bold border border-teal-200 shadow-2xs"
            >
              {showAllLabReports ? 'Show My Lab Reports Only' : `View All Hospital Lab Reports (${labReports.length})`}
            </button>
          )}
        </div>
      </div>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
              <tr>
                <th className="p-4">Lab ID</th>
                <th className="p-4">Patient Name</th>
                <th className="p-4">Test Name & Department</th>
                <th className="p-4">Requested By</th>
                <th className="p-4">Request Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReports.length > 0 ? (
                filteredReports.map((lab) => (
                  <tr key={lab.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono font-bold text-teal-700">{lab.id}</td>
                    <td className="p-4 font-semibold text-slate-800">{lab.patientName}</td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">{lab.testName}</p>
                      <p className="text-[10px] text-slate-400">{lab.department || 'Biochemistry'}</p>
                    </td>
                    <td className="p-4 text-slate-600 font-medium">{lab.requestedBy || 'Dr. Sunita Rao'}</td>
                    <td className="p-4 text-slate-500">{lab.requestDate || lab.date || '2026-08-28'}</td>
                    <td className="p-4">
                      <StatusBadge status={lab.status} />
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        {lab.status !== 'Completed' && (
                          <button
                            onClick={() => {
                              setTargetLabRecord(lab);
                              setShowUploadModal(true);
                            }}
                            className="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1"
                          >
                            <FaCloudUploadAlt />
                            <span>Upload</span>
                          </button>
                        )}
                        <button
                          onClick={() => setPreviewFile(lab)}
                          className="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg text-xs"
                          title="Preview Report Details"
                        >
                          <FaEye />
                        </button>
                        <button
                          onClick={() => exportPDFReport(lab)}
                          className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-xs font-semibold flex items-center space-x-1 border border-rose-200"
                          title="Export / Download PDF Lab Report"
                        >
                          <FaFilePdf />
                          <span>PDF</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400 text-xs">
                    No laboratory records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">Request New Laboratory Test</h3>
            <form onSubmit={handleCreateRequest} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Select Patient</label>
                <select
                  value={requestFormData.patientId}
                  onChange={(e) => setRequestFormData({ ...requestFormData, patientId: e.target.value })}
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">Test Name</label>
                <input
                  type="text"
                  value={requestFormData.testName}
                  onChange={(e) => setRequestFormData({ ...requestFormData, testName: e.target.value })}
                  placeholder="Lipid Profile, Thyroid Test, MRI..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                <select
                  value={requestFormData.department}
                  onChange={(e) => setRequestFormData({ ...requestFormData, department: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="Pathology & Biochemistry">Pathology & Biochemistry</option>
                  <option value="Radiology & Imaging">Radiology & Imaging</option>
                  <option value="Endocrinology Lab">Endocrinology Lab</option>
                  <option value="Microbiology & Serology">Microbiology & Serology</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Requesting Doctor</label>
                <select
                  value={requestFormData.requestedBy}
                  onChange={(e) => setRequestFormData({ ...requestFormData, requestedBy: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsRequestModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold"
                >
                  Create Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {previewFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full h-[600px] p-6 border border-slate-100 flex flex-col relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-800">{previewFile.testName} - Preview</h3>
                <p className="text-xs text-slate-500">Patient: {previewFile.patientName} ({previewFile.fileName})</p>
              </div>
              <button
                onClick={() => setPreviewFile(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
              >
                <FaTimes />
              </button>
            </div>
            <div className="flex-1 bg-slate-100 rounded-2xl my-3 overflow-hidden border border-slate-200 flex items-center justify-center relative">
              {previewFile.fileType?.includes('image') || previewFile.fileUrl?.match(/\.(jpg|jpeg|png|webp)$/i) ? (
                <img
                  src={previewFile.fileUrl}
                  alt={previewFile.fileName}
                  className="max-h-full max-w-full object-contain rounded-xl"
                />
              ) : (
                <iframe
                  src={previewFile.fileUrl}
                  title="PDF Preview"
                  className="w-full h-full border-none"
                />
              )}
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">{previewFile.fileName}</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => setPreviewFile(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium"
                >
                  Close Preview
                </button>
                <a
                  href={previewFile.fileUrl}
                  download={previewFile.fileName}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold flex items-center space-x-1 shadow-xs"
                >
                  <FaDownload />
                  <span>Download File Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
      <FileUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadComplete={handleUploadComplete}
        title={`Upload PDF/Image Report for ${targetLabRecord?.testName || 'Lab Test'}`}
      />
    </div>
  );
};
export default LabReportsPage;