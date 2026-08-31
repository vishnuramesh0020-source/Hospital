import React, { useState } from 'react';
import { useHospital } from '../../context';
import {
  FaBell,
  FaCheckDouble,
  FaTrashAlt,
  FaFilter,
  FaCalendarCheck,
  FaFileInvoiceDollar,
  FaFilePrescription,
  FaVials,
  FaExclamationCircle,
  FaUserPlus,
  FaUserMd,
  FaNotesMedical,
  FaPills,
  FaShieldAlt,
  FaBroom,
} from 'react-icons/fa';

const NotificationCenterPage = () => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearAllNotifications,
  } = useHospital();
  const [filterCategory, setFilterCategory] = useState('');
  const [filterUnreadOnly, setFilterUnreadOnly] = useState(false);

  const filteredNotifications = notifications.filter((n) => {
    const matchesCategory = filterCategory ? n.category === filterCategory : true;
    const matchesUnread = filterUnreadOnly ? !n.read : true;
    return matchesCategory && matchesUnread;
  });

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Appointments':
        return <FaCalendarCheck className="text-teal-600" />;
      case 'Billing':
        return <FaFileInvoiceDollar className="text-amber-500" />;
      case 'Prescriptions':
        return <FaFilePrescription className="text-blue-600" />;
      case 'Lab Reports':
        return <FaVials className="text-purple-600" />;
      case 'Patients':
        return <FaUserPlus className="text-emerald-600" />;
      case 'Staff & Doctors':
        return <FaUserMd className="text-indigo-600" />;
      case 'Medical Records':
        return <FaNotesMedical className="text-rose-600" />;
      case 'Pharmacy':
        return <FaPills className="text-cyan-600" />;
      case 'User Access':
        return <FaShieldAlt className="text-slate-600" />;
      default:
        return <FaExclamationCircle className="text-indigo-600" />;
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Notification Center</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time activity log for appointments, clinical records, billing invoices, lab reports, patient registrations, and staff updates
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {notifications.some((n) => !n.read) && (
            <button
              onClick={markAllNotificationsRead}
              className="px-3.5 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-bold border border-teal-200 shadow-2xs flex items-center space-x-1.5"
            >
              <FaCheckDouble />
              <span>Mark All Read</span>
            </button>
          )}
          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-xl text-xs font-bold border border-rose-200 shadow-2xs flex items-center space-x-1.5"
            >
              <FaBroom />
              <span>Clear Log</span>
            </button>
          )}
          <button
            onClick={() => setFilterUnreadOnly(!filterUnreadOnly)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              filterUnreadOnly
                ? 'bg-rose-50 border-rose-200 text-rose-800 shadow-2xs'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {filterUnreadOnly ? 'Show All Notifications' : 'Unread Only'}
          </button>
        </div>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
        <div className="flex items-center space-x-3 text-xs">
          <FaFilter className="text-slate-400" />
          <span className="font-semibold text-slate-700">Filter Category:</span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700"
          >
            <option value="">All Categories ({notifications.length})</option>
            <option value="Appointments">Appointments</option>
            <option value="Billing">Billing & Invoices</option>
            <option value="Prescriptions">Prescriptions</option>
            <option value="Lab Reports">Lab Reports</option>
            <option value="Patients">Patients</option>
            <option value="Staff & Doctors">Staff & Doctors</option>
            <option value="Medical Records">Medical Records</option>
            <option value="Pharmacy">Pharmacy</option>
            <option value="User Access">User Access & Roles</option>
          </select>
        </div>
      </div>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs divide-y divide-slate-100 overflow-hidden">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              className={`p-5 transition-colors flex items-start justify-between space-x-4 ${
                !n.read ? 'bg-teal-50/40' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start space-x-3.5">
                <div className="p-3 bg-white border border-slate-100 rounded-2xl shadow-2xs text-lg shrink-0 mt-0.5">
                  {getCategoryIcon(n.category)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-100/70 px-2 py-0.5 rounded-md">
                      {n.category}
                    </span>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-rose-500 ring-2 ring-rose-200" title="Unread" />
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-1">{n.title}</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-1.5">{n.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1 shrink-0">
                {!n.read && (
                  <button
                    onClick={() => markNotificationRead(n.id)}
                    className="p-2 text-teal-600 hover:bg-teal-100 rounded-lg text-xs"
                    title="Mark as Read"
                  >
                    <FaCheckDouble />
                  </button>
                )}
                <button
                  onClick={() => deleteNotification(n.id)}
                  className="p-2 text-rose-500 hover:bg-rose-100 rounded-lg text-xs"
                  title="Delete Notification"
                >
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center text-slate-400 text-xs">
            <FaBell className="mx-auto text-3xl mb-2 text-slate-300" />
            <span>No notifications found in this view.</span>
          </div>
        )}
      </div>
    </div>
  );
};
export default NotificationCenterPage;