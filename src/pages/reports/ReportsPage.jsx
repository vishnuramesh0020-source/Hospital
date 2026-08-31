import React, { useState } from 'react';
import { useAuth, useHospital } from '../../context';
import { exportToExcel } from '../../utils/excelExporter';
import { jsPDF } from 'jspdf';
import { Link } from 'react-router-dom';
import {
  FaChartBar,
  FaFilePdf,
  FaFileExcel,
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaFileInvoiceDollar,
  FaPills,
  FaVials,
  FaFilter,
  FaArrowLeft,
} from 'react-icons/fa';

// SET THIS FLAG TO FALSE WHEN YOU WANT TO RESTORE ALL THE FULL DETAILS & FEATURES
const SHOW_COMING_SOON = false;

const ReportsPage = () => {
  const { patients, doctors, appointments, billing, pharmacyStock, labReports } = useHospital();
  const { user, currentRole, hasPermission } = useAuth();
  const isPatient = currentRole === 'Patient';

  const userNameLower = user?.name ? user.name.toLowerCase() : '';
  const userEmailLower = user?.email ? user.email.toLowerCase() : '';
  const matchedPatient = isPatient
    ? patients.find(
        (p) =>
          (userEmailLower && p.email?.toLowerCase() === userEmailLower) ||
          (userNameLower && p.name?.toLowerCase().includes(userNameLower))
      ) || {
        id: 'PAT-9999',
        name: user?.name || 'Patient',
        email: user?.email || '',
        age: 30,
        gender: 'Male',
        bloodGroup: 'O+',
        mobile: '+91 98000 12345',
        address: 'Bangalore, India',
        status: 'Active',
        profileImage: user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
        medicalHistory: 'None Reported',
        allergies: 'None',
        insuranceDetails: 'Self Pay / General Health Insurance',
      }
    : null;
  const rolePatients = isPatient ? [matchedPatient] : patients;
  const isMyRecord = (item) => {
    if (!isPatient) return true;
    const nameMatch = userNameLower && item.patientName && item.patientName.toLowerCase().includes(userNameLower);
    const emailMatch = userEmailLower && item.patientEmail && item.patientEmail.toLowerCase() === userEmailLower;
    return Boolean(nameMatch || emailMatch);
  };
  const roleAppointments = isPatient ? appointments.filter(isMyRecord) : appointments;
  const roleBilling = isPatient ? billing.filter(isMyRecord) : billing;
  const roleLabReports = isPatient ? labReports.filter(isMyRecord) : labReports;
  const [activeReportTab, setActiveReportTab] = useState('Patients');
  const [fromDate, setFromDate] = useState('2026-01-01');
  const [toDate, setToDate] = useState('2026-12-31');
  const canExport = hasPermission('reports', 'export') || hasPermission('billing', 'export') || isPatient;

  const exportReportPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(13, 148, 136);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('VISHNU HOSPITAL - ANALYTICAL REPORT', 14, 18);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(
      `Category: ${activeReportTab} Report | Patient: ${isPatient ? user?.name || 'Rajesh Sharma' : 'All Patients'} | Date: ${fromDate} to ${toDate}`,
      14,
      26
    );
    doc.setTextColor(30, 41, 59);
    let startY = 46;
    if (activeReportTab === 'Patients') {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`Patient Demographics & Clinical Records (${rolePatients.length} Total)`, 14, startY);
      startY += 10;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      rolePatients.forEach((p, idx) => {
        if (startY > 270) {
          doc.addPage();
          startY = 20;
        }
        doc.text(`${idx + 1}. ${p.name} | Age/Gender: ${p.age}/${p.gender} | Blood: ${p.bloodGroup} | Status: ${p.status}`, 14, startY);
        startY += 7;
      });
    } else if (activeReportTab === 'Appointments') {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`Appointments History (${roleAppointments.length} Bookings)`, 14, startY);
      startY += 10;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      roleAppointments.forEach((a, idx) => {
        if (startY > 270) {
          doc.addPage();
          startY = 20;
        }
        doc.text(`${idx + 1}. ${a.id} - ${a.doctorName} (${a.department}) | Date: ${a.date} | Status: ${a.status}`, 14, startY);
        startY += 7;
      });
    } else if (activeReportTab === 'Billing') {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`Billing & Financial Revenue Audit (${roleBilling.length} Invoices)`, 14, startY);
      startY += 10;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      roleBilling.forEach((b, idx) => {
        if (startY > 270) {
          doc.addPage();
          startY = 20;
        }
        doc.text(`${idx + 1}. Invoice #${b.id} - ${b.patientName} | Total: Rs. ${b.amount} | Status: ${b.status}`, 14, startY);
        startY += 7;
      });
    } else if (activeReportTab === 'Laboratory') {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`Laboratory Test Reports (${roleLabReports.length} Tests)`, 14, startY);
      startY += 10;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      roleLabReports.forEach((l, idx) => {
        if (startY > 270) {
          doc.addPage();
          startY = 20;
        }
        doc.text(`${idx + 1}. ${l.id} - ${l.testName} (${l.patientName}) | Date: ${l.date} | Status: ${l.status}`, 14, startY);
        startY += 7;
      });
    } else {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`${activeReportTab} Audit Log`, 14, startY);
      startY += 10;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Report generated successfully for ${activeReportTab} module records.`, 14, startY);
    }
    doc.save(`Vishnu_Hospital_${activeReportTab}_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const exportReportExcel = () => {
    let data = [];
    let headersMap = {};
    if (activeReportTab === 'Patients') {
      data = rolePatients;
      headersMap = { id: 'Patient ID', name: 'Patient Name', age: 'Age', gender: 'Gender', bloodGroup: 'Blood Group', mobile: 'Mobile', status: 'Status', medicalHistory: 'Medical History' };
    } else if (activeReportTab === 'Doctors') {
      data = doctors;
      headersMap = { id: 'Doctor ID', name: 'Doctor Name', department: 'Department', qualification: 'Qualification', experience: 'Experience', consultationFee: 'Consultation Fee (INR)', status: 'Status' };
    } else if (activeReportTab === 'Appointments') {
      data = roleAppointments;
      headersMap = { id: 'Appointment ID', patientName: 'Patient Name', doctorName: 'Doctor Name', department: 'Department', date: 'Date', time: 'Time', status: 'Status' };
    } else if (activeReportTab === 'Billing') {
      data = roleBilling;
      headersMap = { id: 'Invoice ID', patientName: 'Patient Name', consultationCharges: 'Consultation (INR)', labCharges: 'Lab (INR)', pharmacyCharges: 'Pharmacy (INR)', amount: 'Grand Total (INR)', status: 'Status', date: 'Date' };
    } else if (activeReportTab === 'Pharmacy') {
      data = pharmacyStock;
      headersMap = { id: 'Medicine ID', name: 'Medicine Name', category: 'Category', unitPrice: 'Unit Price (INR)', stockQuantity: 'Stock Quantity', supplierName: 'Supplier' };
    } else {
      data = roleLabReports;
      headersMap = { id: 'Lab ID', patientName: 'Patient Name', testName: 'Test Name', department: 'Department', requestedBy: 'Requested By', status: 'Status', requestDate: 'Date' };
    }
    exportToExcel(`Vishnu_Hospital_${activeReportTab}_Report`, data, headersMap);
  };

  const allTabs = [
    { key: 'Patients', icon: FaUserInjured, label: `My Profile (${rolePatients.length})`, patientVisible: true },
    { key: 'Doctors', icon: FaUserMd, label: `Doctors (${doctors.length})`, patientVisible: !isPatient },
    { key: 'Appointments', icon: FaCalendarCheck, label: `My Appointments (${roleAppointments.length})`, patientVisible: true },
    { key: 'Billing', icon: FaFileInvoiceDollar, label: `My Invoices (${roleBilling.length})`, patientVisible: true },
    { key: 'Pharmacy', icon: FaPills, label: `Pharmacy Stock (${pharmacyStock.length})`, patientVisible: !isPatient },
    { key: 'Laboratory', icon: FaVials, label: `My Lab Reports (${roleLabReports.length})`, patientVisible: true },
  ];

  const visibleTabs = allTabs.filter((t) => t.patientVisible);

  // COMING SOON PLACEHOLDER VIEW
  if (SHOW_COMING_SOON) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl max-w-lg w-full space-y-6 relative overflow-hidden">
          <div className="w-20 h-20 bg-teal-50 text-teal-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <FaChartBar className="text-4xl" />
          </div>
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200/60 rounded-full font-bold text-[10px] uppercase tracking-wider">
              🚀 Under Development
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">Reports & Analytics</h2>
            <h3 className="text-lg font-bold text-teal-600">Coming Soon!</h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto pt-1">
              We are enhancing the analytical reporting engine with interactive data charts, automated PDF audit logs, and export capabilities. This module will be released shortly.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100">
            <Link
              to={isPatient ? '/appointments' : '/dashboard'}
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-xs shadow-md shadow-teal-600/20 transition-all"
            >
              <FaArrowLeft className="text-xs" />
              <span>Return to Main Portal</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            {isPatient ? 'My Personal Health Reports & Records' : 'Module 13 – Analytics & Executive Reports'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isPatient
              ? 'View and export your personal analytical health reports, appointments history, and billing invoices'
              : 'Generate and export analytical reports for Patients, Doctors, Appointments, Billing, Pharmacy, and Lab'}
          </p>
        </div>
        <div className="flex space-x-2">
          {canExport && (
            <>
              <button
                onClick={exportReportPDF}
                className="px-3.5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-1.5 shadow-xs"
              >
                <FaFilePdf />
                <span>Export PDF</span>
              </button>
              <button
                onClick={exportReportExcel}
                className="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-1.5 shadow-xs"
              >
                <FaFileExcel />
                <span>Export Excel / CSV</span>
              </button>
            </>
          )}
        </div>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 text-slate-700 font-bold">
          <FaFilter className="text-teal-600" />
          <span>Filter Report Date Range:</span>
        </div>
        <div className="flex items-center space-x-3">
          <div>
            <label className="text-[10px] font-semibold text-slate-500 mr-1.5">From:</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="text-[10px] font-semibold text-slate-500 mr-1.5">To:</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
        </div>
      </div>
      <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap gap-2">
        {visibleTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveReportTab(tab.key)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeReportTab === tab.key
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-extrabold text-xs text-slate-800 uppercase tracking-wider">
            {activeReportTab} Detailed Analytical Log
          </h3>
          <span className="text-[10px] bg-teal-50 text-teal-700 font-bold px-2.5 py-1 rounded-md">
            {isPatient ? `Patient: ${user?.name || 'Rajesh Sharma'}` : 'Showing All Records'}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
              {activeReportTab === 'Patients' && (
                <tr>
                  <th className="p-4">Patient ID</th>
                  <th className="p-4">Full Name</th>
                  <th className="p-4">Age / Gender</th>
                  <th className="p-4">Blood Group</th>
                  <th className="p-4">Mobile</th>
                  <th className="p-4">Status</th>
                </tr>
              )}
              {activeReportTab === 'Doctors' && (
                <tr>
                  <th className="p-4">Doctor ID</th>
                  <th className="p-4">Doctor Name</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Qualification</th>
                  <th className="p-4">Consultation Fee</th>
                  <th className="p-4">Status</th>
                </tr>
              )}
              {activeReportTab === 'Appointments' && (
                <tr>
                  <th className="p-4">APT ID</th>
                  <th className="p-4">Patient Name</th>
                  <th className="p-4">Doctor Name</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Date & Time</th>
                  <th className="p-4">Status</th>
                </tr>
              )}
              {activeReportTab === 'Billing' && (
                <tr>
                  <th className="p-4">Invoice ID</th>
                  <th className="p-4">Patient Name</th>
                  <th className="p-4">Consultation Fee</th>
                  <th className="p-4">Lab Fee</th>
                  <th className="p-4">Pharmacy Fee</th>
                  <th className="p-4">Grand Total</th>
                  <th className="p-4">Status</th>
                </tr>
              )}
              {activeReportTab === 'Pharmacy' && (
                <tr>
                  <th className="p-4">Medicine ID</th>
                  <th className="p-4">Medicine Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Unit Price</th>
                  <th className="p-4">Stock Available</th>
                  <th className="p-4">Supplier</th>
                </tr>
              )}
              {activeReportTab === 'Laboratory' && (
                <tr>
                  <th className="p-4">Lab ID</th>
                  <th className="p-4">Patient Name</th>
                  <th className="p-4">Test Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                </tr>
              )}
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeReportTab === 'Patients' &&
                rolePatients.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-mono font-bold text-teal-700">{p.id}</td>
                    <td className="p-4 font-bold text-slate-900">{p.name}</td>
                    <td className="p-4 text-slate-600">{p.age} Yrs / {p.gender}</td>
                    <td className="p-4 font-bold text-rose-600">{p.bloodGroup}</td>
                    <td className="p-4 text-slate-700">{p.mobile}</td>
                    <td className="p-4">
                      <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-md text-[10px]">
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              {activeReportTab === 'Doctors' &&
                doctors.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-mono font-bold text-teal-700">{d.id}</td>
                    <td className="p-4 font-bold text-slate-900">{d.name}</td>
                    <td className="p-4 text-teal-700 font-semibold">{d.department}</td>
                    <td className="p-4 text-slate-600">{d.qualification}</td>
                    <td className="p-4 font-bold text-slate-900">₹{d.consultationFee}</td>
                    <td className="p-4">
                      <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-md text-[10px]">
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              {activeReportTab === 'Appointments' &&
                roleAppointments.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-mono font-bold text-teal-700">{a.id}</td>
                    <td className="p-4 font-bold text-slate-900">{a.patientName}</td>
                    <td className="p-4 text-slate-700">{a.doctorName}</td>
                    <td className="p-4 text-slate-500">{a.department}</td>
                    <td className="p-4 text-slate-600">{a.date} at {a.time}</td>
                    <td className="p-4">
                      <span className="bg-teal-50 text-teal-700 font-bold px-2 py-0.5 rounded-md text-[10px]">
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              {activeReportTab === 'Billing' &&
                roleBilling.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-mono font-bold text-teal-700">{b.id}</td>
                    <td className="p-4 font-bold text-slate-900">{b.patientName}</td>
                    <td className="p-4 text-slate-600">₹{b.consultationCharges || 800}</td>
                    <td className="p-4 text-slate-600">₹{b.labCharges || 1500}</td>
                    <td className="p-4 text-slate-600">₹{b.pharmacyCharges || 650}</td>
                    <td className="p-4 font-extrabold text-emerald-600">₹{b.amount}</td>
                    <td className="p-4">
                      <span
                        className={`font-bold px-2 py-0.5 rounded-md text-[10px] ${
                          b.status === 'Paid'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              {activeReportTab === 'Pharmacy' &&
                pharmacyStock.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-mono font-bold text-teal-700">{m.id}</td>
                    <td className="p-4 font-bold text-slate-900">{m.name}</td>
                    <td className="p-4 text-slate-600">{m.category}</td>
                    <td className="p-4 font-bold text-slate-900">₹{m.unitPrice}</td>
                    <td className="p-4">
                      <span
                        className={`font-bold px-2 py-0.5 rounded-md text-[10px] ${
                          m.stockQuantity < 20
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {m.stockQuantity} Units
                      </span>
                    </td>
                    <td className="p-4 text-slate-500">{m.supplierName}</td>
                  </tr>
                ))}
              {activeReportTab === 'Laboratory' &&
                roleLabReports.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-mono font-bold text-teal-700">{l.id}</td>
                    <td className="p-4 font-bold text-slate-900">{l.patientName}</td>
                    <td className="p-4 font-bold text-teal-700">{l.testName}</td>
                    <td className="p-4 text-slate-600">{l.category || 'Diagnostic'}</td>
                    <td className="p-4 text-slate-600">{l.date}</td>
                    <td className="p-4">
                      <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-md text-[10px]">
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;