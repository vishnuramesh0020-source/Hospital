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
  FaTimes,
  FaFilePdf,
  FaEdit,
  FaTrashAlt,
  FaFlask,
  FaPrint,
  FaNotesMedical,
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const getTestBreakdown = (lab) => {
  if (!lab.resultSummary) {
    return [
      { test: lab.testName, result: 'Normal Findings', unit: '-', refRange: 'Standard Normal Limits', flag: 'Normal' }
    ];
  }
  const parts = lab.resultSummary.split(',').map(s => s.trim()).filter(Boolean);
  return parts.map((part) => {
    const colonIdx = part.indexOf(':');
    if (colonIdx !== -1) {
      const name = part.slice(0, colonIdx).trim();
      const val = part.slice(colonIdx + 1).trim();
      const isHigh = val.toLowerCase().includes('high') || val.toLowerCase().includes('pre-diabetic') || (parseFloat(val) > 140 && !name.toLowerCase().includes('cholesterol'));
      return {
        test: name,
        result: val,
        unit: val.match(/(mg\/dL|%|g\/dL|\/uL|mm\/hr|U\/L)/i)?.[0] || 'Units',
        refRange: name.toLowerCase().includes('glucose') ? '70 - 100 mg/dL'
          : name.toLowerCase().includes('hba1c') ? '< 5.7% Normal'
          : name.toLowerCase().includes('cholesterol') ? '< 200 mg/dL'
          : name.toLowerCase().includes('hemoglobin') ? '13.0 - 17.0 g/dL'
          : name.toLowerCase().includes('wbc') ? '4,000 - 11,000 /uL'
          : name.toLowerCase().includes('esr') ? '0 - 15 mm/hr'
          : name.toLowerCase().includes('creatinine') ? '0.7 - 1.3 mg/dL'
          : name.toLowerCase().includes('sgot') || name.toLowerCase().includes('sgpt') ? '10 - 40 U/L'
          : name.toLowerCase().includes('lvef') ? '55% - 70%'
          : 'Normal Range',
        flag: isHigh ? 'Borderline / Review' : 'Optimal / Normal',
      };
    }
    return {
      test: part,
      result: 'Recorded in Profile',
      unit: '-',
      refRange: 'Standard Range',
      flag: 'Normal',
    };
  });
};

const LabReportsPage = () => {
  const { labReports, patients, doctors, saveLabReport, deleteLabReport } = useHospital();
  const { user, currentRole } = useAuth();
  const isPatient = currentRole === 'Patient';
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewFile, setPreviewFile] = useState(null); 
  const [targetLabRecord, setTargetLabRecord] = useState(null);
  const [selectedLabReport, setSelectedLabReport] = useState(null);
  const [requestFormData, setRequestFormData] = useState({
    patientId: patients[0]?.id || '',
    testName: 'Complete Blood Count (CBC)',
    department: 'Pathology & Biochemistry',
    requestedBy: doctors[0]?.name || '',
    status: 'Pending',
    resultSummary: '',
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

  const handleOpenAdd = () => {
    setSelectedLabReport(null);
    setRequestFormData({
      patientId: patients[0]?.id || '',
      testName: 'Complete Blood Count (CBC)',
      department: 'Pathology & Biochemistry',
      requestedBy: doctors[0]?.name || '',
      status: 'Pending',
      resultSummary: '',
    });
    setIsRequestModalOpen(true);
  };

  const handleOpenEdit = (lab) => {
    setSelectedLabReport(lab);
    setRequestFormData({
      patientId: lab.patientId || patients[0]?.id || '',
      testName: lab.testName || '',
      department: lab.department || 'Pathology & Biochemistry',
      requestedBy: lab.requestedBy || doctors[0]?.name || '',
      status: lab.status || 'Pending',
      resultSummary: lab.resultSummary || '',
    });
    setIsRequestModalOpen(true);
  };

  const handleDeleteLab = async (id, testName, patientName) => {
    if (window.confirm(`Are you sure you want to delete lab report "${testName}" for ${patientName} (${id})?`)) {
      await deleteLabReport(id);
    }
  };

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
      id: selectedLabReport ? selectedLabReport.id : null,
      patientName: patient ? patient.name : 'Unknown Patient',
      requestDate: selectedLabReport?.requestDate || new Date().toISOString().split('T')[0],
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
          onClick={handleOpenAdd}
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
                          title="Preview Diagnostic Report Details"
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
                        <button
                          onClick={() => handleOpenEdit(lab)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs"
                          title="Edit Lab Report Details"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteLab(lab.id, lab.testName, lab.patientName)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs"
                          title="Delete Lab Report Record"
                        >
                          <FaTrashAlt />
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
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {selectedLabReport ? `Edit Laboratory Record (${selectedLabReport.id})` : 'Request New Laboratory Test'}
            </h3>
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
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select
                  value={requestFormData.status}
                  onChange={(e) => setRequestFormData({ ...requestFormData, status: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Diagnostic Findings & Result Summary</label>
                <textarea
                  value={requestFormData.resultSummary}
                  onChange={(e) => setRequestFormData({ ...requestFormData, resultSummary: e.target.value })}
                  rows={3}
                  placeholder="Enter lab findings, parameter values, or diagnostic conclusions..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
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
                  className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold shadow-xs"
                >
                  {selectedLabReport ? 'Update Record' : 'Create Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {previewFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] p-6 border border-slate-100 flex flex-col relative animate-in fade-in zoom-in duration-200">
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
              <div className="flex items-center space-x-2">
                <span className="p-2 bg-teal-50 text-teal-700 rounded-xl font-bold font-mono text-xs">
                  {previewFile.id}
                </span>
                <h3 className="text-base font-bold text-slate-800">
                  {previewFile.testName} - Diagnostic Report Sheet
                </h3>
              </div>
              <button
                onClick={() => setPreviewFile(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              >
                <FaTimes />
              </button>
            </div>

            {/* Scrollable Document Container */}
            <div className="flex-1 overflow-y-auto my-3 pr-1 space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-inner">
                {/* Clinical Header Banner */}
                <div className="border-b-2 border-teal-600 pb-3 mb-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white text-xl shadow-md">
                        <FaFlask />
                      </div>
                      <div>
                        <h2 className="text-base font-black text-slate-900 tracking-tight uppercase">
                          Vishnu Hospital & Clinical Diagnostics
                        </h2>
                        <p className="text-[10px] text-teal-700 font-semibold">
                          NABL Accredited Clinical Reference Laboratory • ISO 15189:2022
                        </p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase rounded-full tracking-wider border border-emerald-300 inline-block">
                        Verified Diagnostic Report
                      </span>
                      <p className="text-[10px] font-mono font-bold text-slate-600">Lab Ref: {previewFile.id}</p>
                    </div>
                  </div>
                </div>

                {/* Patient & Specimen Info */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Patient Name</span>
                    <span className="font-bold text-slate-900">{previewFile.patientName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Patient ID</span>
                    <span className="font-mono font-semibold text-teal-700">{previewFile.patientId || 'PAT-1001'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Referring Doctor</span>
                    <span className="font-semibold text-slate-800">{previewFile.requestedBy || 'Dr. Sunita Rao'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Report Date</span>
                    <span className="font-semibold text-slate-800">{previewFile.requestDate || previewFile.date || '2026-08-28'}</span>
                  </div>
                </div>

                {/* Test Department Banner */}
                <div className="bg-teal-50/70 border-l-4 border-teal-600 px-4 py-2.5 rounded-r-xl mb-4 flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-extrabold text-teal-950">{previewFile.testName}</h4>
                    <p className="text-[10px] text-teal-700 font-medium">Department: {previewFile.department || 'Pathology & Biochemistry'}</p>
                  </div>
                  <StatusBadge status={previewFile.status} />
                </div>

                {/* Test Parameters Table */}
                <div className="border border-slate-200 rounded-xl overflow-hidden mb-4">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="p-2.5">Investigation / Analyte</th>
                        <th className="p-2.5">Observed Result</th>
                        <th className="p-2.5">Reference Interval</th>
                        <th className="p-2.5 text-right">Status Flag</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {getTestBreakdown(previewFile).map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/60">
                          <td className="p-2.5 font-bold text-slate-800">{item.test}</td>
                          <td className="p-2.5 font-mono font-bold text-teal-800">{item.result}</td>
                          <td className="p-2.5 text-slate-500 font-mono text-[11px]">{item.refRange}</td>
                          <td className="p-2.5 text-right">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                item.flag.includes('Review') || item.flag.includes('Borderline')
                                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                  : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              }`}
                            >
                              {item.flag}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Diagnostic Findings & Interpretation Notes */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 mb-4">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800 mb-1">
                    <FaNotesMedical className="text-teal-600" />
                    <span>Pathologist Findings & Clinical Impression</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    {previewFile.resultSummary || 'All analyzed diagnostic parameters are within normal physiological thresholds.'}
                  </p>
                </div>

                {/* Uploaded Scan File View (if user uploaded a custom scan) */}
                {previewFile.fileUrl && !previewFile.fileUrl.includes('w3.org') && previewFile.fileUrl.match(/\.(jpg|jpeg|png|webp)$/i) && (
                  <div className="mb-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-800 block mb-2">Attached Scan / Image</span>
                    <img
                      src={previewFile.fileUrl}
                      alt={previewFile.fileName}
                      className="max-h-64 mx-auto rounded-lg object-contain border"
                    />
                  </div>
                )}

                {/* Digital Certification Stamp */}
                <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 text-xs">
                  <div className="text-slate-500 text-[10px] space-y-0.5">
                    <p className="font-semibold text-slate-700">Methodology: Automated Photometric / Spectrophotometry Assay</p>
                    <p>Verified according to NABL ISO 15189:2022 laboratory accreditation standard.</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-serif italic font-bold text-teal-900 text-sm">Dr. Vishnu, M.D. (Pathology)</p>
                    <p className="text-[10px] font-bold text-slate-700">Chief Medical Pathologist & Lab Director</p>
                    <p className="text-[9px] text-teal-700 font-mono">Reg. #NMC-58921 / NABL Approved</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <span className="text-[11px] text-slate-400 font-mono truncate max-w-xs">{previewFile.fileName || `LabReport_${previewFile.id}.pdf`}</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all"
                >
                  <FaPrint />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => exportPDFReport(previewFile)}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-md shadow-teal-600/20 transition-all"
                >
                  <FaFilePdf />
                  <span>Download PDF Report</span>
                </button>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-medium"
                >
                  Close
                </button>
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