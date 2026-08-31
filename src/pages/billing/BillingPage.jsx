import React, { useState } from 'react';
import { useAuth, useHospital } from '../../context';
import StatusBadge from '../../components/common/StatusBadge';
import { exportToExcel } from '../../utils/excelExporter';
import emailService from '../../services/emailService';
import { jsPDF } from 'jspdf';
import {
  FaPlus,
  FaCheckCircle,
  FaPaperPlane,
  FaFilePdf,
  FaFileExcel,
  FaReceipt,
  FaTimes,
} from 'react-icons/fa';
const BillingPage = () => {
  const { billing, patients, saveBillingRecord, markInvoicePaid } = useHospital();
  const { user, currentRole, hasPermission } = useAuth();
  const isPatient = currentRole === 'Patient';
  const [showAllBilling, setShowAllBilling] = useState(false);
  const userNameLower = user?.name ? user.name.toLowerCase() : '';
  const userEmailLower = user?.email ? user.email.toLowerCase() : '';
  const roleScopedBilling = (isPatient && !showAllBilling)
    ? billing.filter(
        (b) =>
          (userNameLower && b.patientName?.toLowerCase().includes(userNameLower)) ||
          (userEmailLower && b.patientEmail?.toLowerCase() === userEmailLower)
      )
    : billing;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [formData, setFormData] = useState(() => ({
    patientId: '',
    consultationCharges: 1200,
    labCharges: 800,
    pharmacyCharges: 500,
    discountPercent: 10,
    taxPercent: 18,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  }));
  const canCreate = hasPermission('billing', 'create');
  const canExport = hasPermission('billing', 'export');
  const subtotal = formData.consultationCharges + formData.labCharges + formData.pharmacyCharges;
  const discountAmount = (subtotal * formData.discountPercent) / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = (taxableAmount * formData.taxPercent) / 100;
  const grandTotal = taxableAmount + taxAmount;
  const handleCreate = async (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === formData.patientId) || patients[0];
    const payload = {
      ...formData,
      patientName: patient ? patient.name : 'Unknown Patient',
      discountAmount,
      taxAmount,
      amount: parseFloat(grandTotal.toFixed(2)),
      service: `Consultation (₹${formData.consultationCharges}) + Lab (₹${formData.labCharges}) + Pharmacy (₹${formData.pharmacyCharges})`,
    };
    await saveBillingRecord(payload);
    setIsModalOpen(false);
  };
  const handleSendEmail = (b) => {
    const patient = patients.find((p) => p.id === b.patientId || p.name === b.patientName);
    const email = patient ? patient.email : 'patient@example.com';
    emailService.sendBillingInvoice(b.patientName, email, b.id, b.amount);
  };
  const exportPDFInvoice = (b) => {
    const doc = new jsPDF();
    doc.setFillColor(13, 148, 136);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('VISHNU HOSPITAL & HEALTHCARE CENTER', 14, 18);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('GSTIN: 29AAAAA0000A1Z5 | Helpline: +91 80 2345 6789', 14, 26);
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`INVOICE #${b.id}`, 14, 46);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Invoice Date: ${b.date}`, 140, 44);
    doc.text(`Payment Due: ${b.dueDate}`, 140, 50);
    doc.text(`Status: ${b.status}`, 140, 56);
    doc.line(14, 60, 196, 60);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`Billed To: ${b.patientName}`, 14, 68);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Patient ID: ${b.patientId || 'N/A'}`, 14, 74);
    let startY = 86;
    doc.setFillColor(241, 245, 249);
    doc.rect(14, startY - 6, 182, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text('Particulars / Charge Head', 16, startY);
    doc.text('Amount (Rs.)', 160, startY);
    doc.setFont('helvetica', 'normal');
    startY += 10;
    doc.text('Consultation Charges', 16, startY);
    doc.text(`Rs. ${(b.consultationCharges || 1200).toFixed(2)}`, 160, startY);
    startY += 8;
    doc.text('Laboratory & Diagnostic Charges', 16, startY);
    doc.text(`Rs. ${(b.labCharges || 800).toFixed(2)}`, 160, startY);
    startY += 8;
    doc.text('Pharmacy & Medication Charges', 16, startY);
    doc.text(`Rs. ${(b.pharmacyCharges || 500).toFixed(2)}`, 160, startY);
    startY += 10;
    doc.line(14, startY, 196, startY);
    startY += 8;
    doc.text(`Discount (${b.discountPercent || 10}%):`, 120, startY);
    doc.text(`- Rs. ${(b.discountAmount || 250).toFixed(2)}`, 160, startY);
    startY += 8;
    doc.text(`GST Tax (${b.taxPercent || 18}%):`, 120, startY);
    doc.text(`+ Rs. ${(b.taxAmount || 405).toFixed(2)}`, 160, startY);
    startY += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Grand Total Amount:', 120, startY);
    doc.text(`Rs. ${b.amount.toLocaleString()}`, 160, startY);
    startY += 30;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Thank you for choosing Vishnu Hospital. For billing queries contact accounting@vishnuhospital.com', 14, startY);
    doc.save(`Invoice_${b.patientName.replace(/\s+/g, '_')}_${b.id}.pdf`);
  };
  const exportExcelBilling = () => {
    const headersMap = {
      id: 'Invoice ID',
      patientName: 'Patient Name',
      consultationCharges: 'Consultation (INR)',
      labCharges: 'Lab Charges (INR)',
      pharmacyCharges: 'Pharmacy (INR)',
      discountAmount: 'Discount (INR)',
      taxAmount: 'GST Tax (INR)',
      amount: 'Grand Total (INR)',
      status: 'Payment Status',
      date: 'Invoice Date',
      dueDate: 'Due Date',
    };
    exportToExcel('Vishnu_Hospital_Billing_Report', billing, headersMap);
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Billing & Payments</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Itemized charges (Consultation, Lab, Pharmacy), Discounts, GST Taxes, Invoices, Receipts, PDF & Excel exports
          </p>
        </div>
        <div className="flex space-x-2">
          {isPatient && (
            <button
              onClick={() => setShowAllBilling(!showAllBilling)}
              className="px-3.5 py-2.5 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-bold border border-teal-200"
            >
              {showAllBilling ? 'Show My Bills Only' : `View All Hospital Invoices (${billing.length})`}
            </button>
          )}
          {canExport && (
            <button
              onClick={exportExcelBilling}
              className="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-1.5 shadow-xs"
              title="Export All Billing Records to Excel Spreadsheet"
            >
              <FaFileExcel />
              <span>Export Excel</span>
            </button>
          )}
          {canCreate && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20"
            >
              <FaPlus />
              <span>Generate Itemized Bill</span>
            </button>
          )}
        </div>
      </div>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
              <tr>
                <th className="p-4">Invoice #</th>
                <th className="p-4">Patient Name</th>
                <th className="p-4">Itemized Charges Breakdown</th>
                <th className="p-4">Discount / Tax</th>
                <th className="p-4">Grand Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {roleScopedBilling.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono font-bold text-teal-700">{b.id}</td>
                  <td className="p-4 font-semibold text-slate-800">{b.patientName}</td>
                  <td className="p-4 max-w-[240px] text-slate-600">
                    <p className="text-[11px] leading-tight">
                      Consultation: ₹{b.consultationCharges || 1200} | Lab: ₹{b.labCharges || 800} | Pharmacy: ₹{b.pharmacyCharges || 500}
                    </p>
                  </td>
                  <td className="p-4 text-slate-600 text-[11px]">
                    <span className="text-emerald-600 font-semibold">Disc: -₹{b.discountAmount || 250}</span>
                    <br />
                    <span className="text-slate-500">GST (18%): +₹{b.taxAmount || 405}</span>
                  </td>
                  <td className="p-4 font-extrabold text-slate-900 text-sm">
                    ₹{b.amount.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <button
                        onClick={() => handleSendEmail(b)}
                        className="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg text-xs"
                        title="Send Email Invoice"
                      >
                        <FaPaperPlane />
                      </button>
                      {canExport && (
                        <button
                          onClick={() => exportPDFInvoice(b)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs"
                          title="Export PDF Invoice"
                        >
                          <FaFilePdf />
                        </button>
                      )}
                      {b.status === 'Paid' && (
                        <button
                          onClick={() => setSelectedReceipt(b)}
                          className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg text-xs"
                          title="View Payment Receipt"
                        >
                          <FaReceipt />
                        </button>
                      )}
                      {b.status === 'Pending' && canCreate && (
                        <button
                          onClick={() => markInvoicePaid(b.id)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-semibold flex items-center space-x-1"
                        >
                          <FaCheckCircle />
                          <span>Mark Paid</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-800 mb-4">Generate Itemized Hospital Invoice</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Select Patient</label>
                <select
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.id})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Consultation (₹)</label>
                  <input
                    type="number"
                    value={formData.consultationCharges}
                    onChange={(e) => setFormData({ ...formData, consultationCharges: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Lab Charges (₹)</label>
                  <input
                    type="number"
                    value={formData.labCharges}
                    onChange={(e) => setFormData({ ...formData, labCharges: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pharmacy (₹)</label>
                  <input
                    type="number"
                    value={formData.pharmacyCharges}
                    onChange={(e) => setFormData({ ...formData, pharmacyCharges: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Discount (%)</label>
                  <input
                    type="number"
                    value={formData.discountPercent}
                    onChange={(e) => setFormData({ ...formData, discountPercent: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">GST Tax (%)</label>
                  <input
                    type="number"
                    value={formData.taxPercent}
                    onChange={(e) => setFormData({ ...formData, taxPercent: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount ({formData.discountPercent}%):</span>
                  <span>- ₹{discountAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GST Tax ({formData.taxPercent}%):</span>
                  <span>+ ₹{taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-extrabold text-sm border-t border-slate-200 pt-1.5">
                  <span>Grand Total:</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  required
                />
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
                  Generate Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-base font-bold text-slate-800 flex items-center space-x-1.5">
                <FaReceipt className="text-teal-600" />
                <span>Payment Receipt #{selectedReceipt.receiptId || 'RCP-9001'}</span>
              </h3>
              <button onClick={() => setSelectedReceipt(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <FaTimes />
              </button>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-center">
              <span className="text-[10px] uppercase font-bold text-emerald-600">Payment Status</span>
              <h2 className="text-2xl font-extrabold text-emerald-800 mt-1">PAID IN FULL</h2>
              <p className="text-xs text-emerald-700 mt-0.5">Amount Received: ₹{selectedReceipt.amount.toLocaleString()}</p>
            </div>
            <div className="space-y-2 text-xs text-slate-600">
              <p><strong>Patient Name:</strong> {selectedReceipt.patientName}</p>
              <p><strong>Invoice Reference:</strong> #{selectedReceipt.id}</p>
              <p><strong>Payment Date:</strong> {selectedReceipt.date}</p>
            </div>
            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                onClick={() => exportPDFInvoice(selectedReceipt)}
                className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold flex items-center space-x-1"
              >
                <FaFilePdf />
                <span>Download PDF Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default BillingPage;