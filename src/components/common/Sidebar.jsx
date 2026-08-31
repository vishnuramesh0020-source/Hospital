import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context';
import {
  FaChartPie,
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaNotesMedical,
  FaFilePrescription,
  FaVials,
  FaPills,
  FaFileInvoiceDollar,
  FaMapMarkedAlt,
  FaBell,
  FaUserShield,
  FaChartBar,
} from 'react-icons/fa';
const Sidebar = ({ isMobileOpen, onCloseMobile }) => {
  const { hasPermission } = useAuth();
  const allNavItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FaChartPie, module: 'dashboard' },
    { path: '/patients', label: 'Patients', icon: FaUserInjured, module: 'patients' },
    { path: '/doctors', label: 'Doctors', icon: FaUserMd, module: 'doctors' },
    { path: '/appointments', label: 'Appointments', icon: FaCalendarCheck, module: 'appointments' },
    { path: '/records', label: 'Medical Records', icon: FaNotesMedical, module: 'records' },
    { path: '/prescriptions', label: 'Prescriptions', icon: FaFilePrescription, module: 'prescriptions' },
    { path: '/lab-reports', label: 'Lab Reports', icon: FaVials, module: 'lab_reports' },
    { path: '/pharmacy', label: 'Pharmacy', icon: FaPills, module: 'pharmacy' },
    { path: '/billing', label: 'Billing Records', icon: FaFileInvoiceDollar, module: 'billing' },
    { path: '/notifications', label: 'Notification Center', icon: FaBell, module: 'notifications' },
    { path: '/reports', label: 'Reports & Analytics', icon: FaChartBar, module: 'reports' },
    { path: '/map', label: 'Hospital Location', icon: FaMapMarkedAlt, module: 'map' },
    { path: '/admin/roles', label: 'User & Role Access', icon: FaUserShield, module: 'admin_roles' },
  ];
  const visibleNavItems = allNavItems.filter((item) => hasPermission(item.module, 'read'));
  const navContent = (
    <div className="flex flex-col justify-between h-full space-y-4">
      <div className="space-y-1">
        <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
          Permitted Modules
        </p>
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon className="text-base shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
      <div className="bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 p-4 rounded-2xl">
        <h5 className="font-bold text-xs text-teal-900">Emergency Helpline</h5>
        <p className="text-[11px] text-teal-700 mt-1">+91 80 2345 6789</p>
        <span className="inline-block mt-2 text-[10px] bg-teal-600 text-white font-bold px-2 py-0.5 rounded-md">
          24x7 Active
        </span>
      </div>
    </div>
  );
  return (
    <>
      <aside className="w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-65px)] p-4 hidden md:flex flex-col">
        {navContent}
      </aside>
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden" onClick={onCloseMobile}>
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <aside
            className="relative w-64 bg-white min-h-full p-4 flex flex-col z-50 shadow-2xl animate-slideRight"
            onClick={(e) => e.stopPropagation()}
          >
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
export default Sidebar;