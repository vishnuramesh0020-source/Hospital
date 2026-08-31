import React, { useState, useEffect } from 'react';
import { useHospital, useAuth } from '../../context';
import { Link } from 'react-router-dom';
import StatusBadge from '../../components/common/StatusBadge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaFileInvoiceDollar,
  FaPills,
  FaVials,
  FaBell,
  FaRupeeSign,
  FaPlus,
  FaCloudSun,
  FaArrowUp,
  FaFilePrescription,
  FaMapMarkedAlt,
} from 'react-icons/fa';
const revenueData = [
  { day: 'Mon', revenue: 42000, patients: 24 },
  { day: 'Tue', revenue: 58000, patients: 32 },
  { day: 'Wed', revenue: 49000, patients: 28 },
  { day: 'Thu', revenue: 65000, patients: 36 },
  { day: 'Fri', revenue: 78000, patients: 45 },
  { day: 'Sat', revenue: 54000, patients: 30 },
  { day: 'Sun', revenue: 35000, patients: 18 },
];
const patientTypeData = [
  { name: 'Cardiology', value: 35, color: '#0d9488' },
  { name: 'Neurology', value: 25, color: '#0284c7' },
  { name: 'Orthopedics', value: 20, color: '#6366f1' },
  { name: 'Pediatrics', value: 20, color: '#f59e0b' },
];
const DashboardPage = () => {
  const { user, currentRole } = useAuth();
  const {
    patients = [],
    doctors = [],
    appointments = [],
    billing = [],
    pharmacyStock = [],
    notifications = [],
    labReports = [],
    prescriptions = [],
  } = useHospital();
  const isPatient = currentRole === 'Patient';
  const [weather, setWeather] = useState({
    city: 'Bangalore, KA',
    temp: '26°C',
    condition: 'Partly Cloudy',
    humidity: '65%',
  });
  useEffect(() => {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=12.9784&longitude=77.6408&current_weather=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.current_weather) {
          setWeather({
            city: 'Bangalore, KA',
            temp: `${data.current_weather.temperature}°C`,
            condition: data.current_weather.weathercode === 0 ? 'Clear Sky' : 'Partly Cloudy',
            humidity: '62%',
          });
        }
      })
      .catch(() => {});
  }, []);
  const userNameLower = user?.name ? user.name.toLowerCase() : '';
  const userEmailLower = user?.email ? user.email.toLowerCase() : '';
  const isMyRecord = (item) => {
    if (!isPatient) return true;
    const nameMatch = userNameLower && item.patientName && item.patientName.toLowerCase().includes(userNameLower);
    const emailMatch = userEmailLower && item.patientEmail && item.patientEmail.toLowerCase() === userEmailLower;
    return Boolean(nameMatch || emailMatch);
  };
  const myAppointments = isPatient ? appointments.filter(isMyRecord) : appointments;
  const myPrescriptions = isPatient ? prescriptions.filter(isMyRecord) : prescriptions;
  const myLabReports = isPatient ? labReports.filter(isMyRecord) : labReports;
  const myBills = isPatient ? billing.filter(isMyRecord) : billing;
  const totalPatientsCount = patients.length;
  const totalDoctorsCount = doctors.length;
  const todayAppointmentsCount = appointments.filter((a) => a.date === new Date().toISOString().split('T')[0] || a.status === 'Confirmed' || a.status === 'Upcoming').length;
  const pendingBillsCount = billing.filter((b) => b.status === 'Pending').length;
  const totalRevenue = billing.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  const unreadNotifsCount = notifications.filter((n) => !n.read).length;
  const adminSummaryCards = [
    { label: 'Total Patients', value: totalPatientsCount, icon: FaUserInjured, color: 'bg-teal-500', link: '/patients' },
    { label: 'Total Doctors', value: totalDoctorsCount, icon: FaUserMd, color: 'bg-blue-500', link: '/doctors' },
    { label: "Today's Appointments", value: todayAppointmentsCount, icon: FaCalendarCheck, color: 'bg-emerald-500', link: '/appointments' },
    { label: 'Pending Bills', value: pendingBillsCount, icon: FaFileInvoiceDollar, color: 'bg-amber-500', link: '/billing' },
    { label: 'Pharmacy Stock', value: `${pharmacyStock.length} Medicines`, icon: FaPills, color: 'bg-indigo-500', link: '/pharmacy' },
    { label: 'Laboratory Reports', value: `${labReports.length} Reports`, icon: FaVials, color: 'bg-purple-500', link: '/lab-reports' },
    { label: 'Notifications', value: `${unreadNotifsCount} Unread`, icon: FaBell, color: 'bg-rose-500', link: '/notifications' },
    { label: 'Revenue Summary', value: `₹${totalRevenue.toLocaleString()}`, icon: FaRupeeSign, color: 'bg-teal-700', link: '/billing' },
  ];
  const patientSummaryCards = [
    { label: 'My Appointments', value: `${myAppointments.length} Active`, icon: FaCalendarCheck, color: 'bg-teal-600', link: '/appointments' },
    { label: 'My Prescriptions', value: `${myPrescriptions.length} Issued`, icon: FaFilePrescription, color: 'bg-blue-600', link: '/prescriptions' },
    { label: 'My Lab Reports', value: `${myLabReports.length} Tests`, icon: FaVials, color: 'bg-purple-600', link: '/lab-reports' },
    { label: 'My Invoices & Bills', value: `${myBills.length} Records`, icon: FaFileInvoiceDollar, color: 'bg-emerald-600', link: '/billing' },
  ];
  return (
    <div className="space-y-6 pb-8">
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
            {isPatient ? 'Vishnu Patient Care Portal' : 'Vishnu Hospital Analytics'}
          </span>
          <h2 className="text-2xl font-extrabold mt-2">Welcome Back, {user?.name || 'Patient'}!</h2>
          <p className="text-xs text-teal-100 mt-1 max-w-xl">
            {isPatient
              ? 'Access your personal health records, view upcoming doctor consultations, and track lab test reports.'
              : 'Here is your daily clinical overview, patient flow analytics, and operational metrics.'}
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center space-x-4 shrink-0 min-w-[220px]">
          <FaCloudSun className="text-4xl text-amber-300" />
          <div>
            <p className="text-xs font-medium text-teal-100">{weather.city}</p>
            <h4 className="text-xl font-bold">{weather.temp}</h4>
            <p className="text-[10px] text-teal-200">{weather.condition} • Humidity {weather.humidity}</p>
          </div>
        </div>
      </div>
      {isPatient ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {patientSummaryCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Link
                  key={index}
                  to={card.link}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all group relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">{card.label}</p>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1">{card.value}</h3>
                    </div>
                    <div className={`${card.color} text-white p-3 rounded-2xl shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="text-xl" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center text-[10px] text-teal-700 font-semibold space-x-1">
                    <span>View Details →</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">My Appointments</h3>
                  <p className="text-xs text-slate-500">Your scheduled doctor visits and consultations</p>
                </div>
                <Link
                  to="/appointments"
                  className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl flex items-center space-x-1 shadow-sm"
                >
                  <FaPlus className="text-xs" />
                  <span>Book Appointment</span>
                </Link>
              </div>
              {myAppointments.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {myAppointments.slice(0, 4).map((apt) => (
                    <div key={apt.id} className="py-3 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center font-bold text-xs">
                          <FaUserMd className="text-lg" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{apt.doctorName}</p>
                          <p className="text-[11px] text-slate-500">{apt.department} • {apt.date} at {apt.time}</p>
                        </div>
                      </div>
                      <StatusBadge status={apt.status} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No upcoming appointments scheduled.
                </div>
              )}
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-800">Health Shortcuts</h3>
              <div className="space-y-2.5">
                <Link
                  to="/doctors"
                  className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-200 rounded-2xl flex items-center space-x-3 transition-colors group"
                >
                  <FaUserMd className="text-teal-600 text-lg group-hover:scale-110 transition-transform" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">Find a Specialist Doctor</h5>
                    <p className="text-[10px] text-slate-500">Browse doctor profiles & fees</p>
                  </div>
                </Link>
                <Link
                  to="/prescriptions"
                  className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-200 rounded-2xl flex items-center space-x-3 transition-colors group"
                >
                  <FaFilePrescription className="text-blue-600 text-lg group-hover:scale-110 transition-transform" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">Download Prescriptions</h5>
                    <p className="text-[10px] text-slate-500">Get signed PDF clinical Rx</p>
                  </div>
                </Link>
                <Link
                  to="/lab-reports"
                  className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-200 rounded-2xl flex items-center space-x-3 transition-colors group"
                >
                  <FaVials className="text-purple-600 text-lg group-hover:scale-110 transition-transform" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">Diagnostic Test Reports</h5>
                    <p className="text-[10px] text-slate-500">Blood, X-Ray & MRI results</p>
                  </div>
                </Link>
                <Link
                  to="/map"
                  className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-200 rounded-2xl flex items-center space-x-3 transition-colors group"
                >
                  <FaMapMarkedAlt className="text-emerald-600 text-lg group-hover:scale-110 transition-transform" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">Hospital GPS Directions</h5>
                    <p className="text-[10px] text-slate-500">Find nearest hospital branch</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {adminSummaryCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Link
                  key={index}
                  to={card.link}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all group relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">{card.label}</p>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1">{card.value}</h3>
                    </div>
                    <div className={`${card.color} text-white p-3 rounded-2xl shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="text-xl" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center text-[10px] text-emerald-600 font-semibold space-x-1">
                    <FaArrowUp />
                    <span>+12.4% vs last week</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Weekly Revenue & Patient Admissions</h3>
                  <p className="text-xs text-slate-500">Financial earnings overview across past 7 days</p>
                </div>
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                  Aug 2026
                </span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Department Demographics</h3>
                <p className="text-xs text-slate-500">Patient distribution across specialties</p>
              </div>
              <div className="h-48 my-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={patientTypeData} innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value">
                      {patientTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {patientTypeData.map((item) => (
                  <div key={item.name} className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-600 text-[11px] font-medium">{item.name} ({item.value}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
export default DashboardPage;