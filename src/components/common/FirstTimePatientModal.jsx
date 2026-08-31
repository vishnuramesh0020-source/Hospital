import React from 'react';
import { useAuth } from '../../context';
import {
  FaHospitalSymbol,
  FaCalendarCheck,
  FaFilePrescription,
  FaVials,
  FaFileInvoiceDollar,
  FaArrowRight,
} from 'react-icons/fa';
const FirstTimePatientModal = () => {
  const { user, currentRole, dismissFirstTimeWelcome } = useAuth();
  if (currentRole !== 'Patient' || !user?.isFirstTimeUser) {
    return null;
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-slate-100 relative overflow-hidden space-y-6">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="text-center relative z-10 space-y-2">
          <div className="w-16 h-16 bg-gradient-to-br from-teal-600 to-emerald-600 text-white rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-teal-600/30">
            <FaHospitalSymbol className="text-3xl" />
          </div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
            First-Time Portal Access
          </span>
          <h2 className="text-xl font-extrabold text-slate-900">
            Welcome, {user?.name || 'Patient'}! 🎉
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
            Your patient account has been successfully created. You can now access full digital healthcare services from your portal.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 flex items-start space-x-3">
            <div className="p-2.5 bg-teal-600 text-white rounded-xl shadow-xs shrink-0">
              <FaCalendarCheck className="text-sm" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">Doctor Consultations</h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Book & manage specialist doctor visits</p>
            </div>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 flex items-start space-x-3">
            <div className="p-2.5 bg-blue-600 text-white rounded-xl shadow-xs shrink-0">
              <FaFilePrescription className="text-sm" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">Digital Prescriptions</h4>
              <p className="text-[10px] text-slate-500 mt-0.5">View & download signed PDF clinical Rx</p>
            </div>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 flex items-start space-x-3">
            <div className="p-2.5 bg-purple-600 text-white rounded-xl shadow-xs shrink-0">
              <FaVials className="text-sm" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">Diagnostic Reports</h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Check lab test findings & blood reports</p>
            </div>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 flex items-start space-x-3">
            <div className="p-2.5 bg-emerald-600 text-white rounded-xl shadow-xs shrink-0">
              <FaFileInvoiceDollar className="text-sm" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">Billing & Receipts</h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Track consultation fees & payment receipts</p>
            </div>
          </div>
        </div>
        <div className="pt-2 relative z-10">
          <button
            onClick={dismissFirstTimeWelcome}
            className="w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-teal-600/25 transition-all"
          >
            <span>Get Started & Explore My Portal</span>
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};
export default FirstTimePatientModal;