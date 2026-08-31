import React, { createContext, useContext, useState, useEffect } from 'react';
import appointmentService from '../services/appointmentService';
const AppointmentContext = createContext();
export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchAppointments = async () => {
    setLoading(true);
    const data = await appointmentService.getAppointments();
    setAppointments(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchAppointments();
  }, []);
  const createAppointment = async (aptData) => {
    const created = await appointmentService.createAppointment(aptData);
    setAppointments((prev) => [created, ...prev]);
    return created;
  };
  const rescheduleAppointment = async (id, newDate, newTime) => {
    const updatedApt = await appointmentService.rescheduleAppointment(id, newDate, newTime);
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, date: newDate, time: newTime, status: 'Upcoming' } : a))
    );
    return updatedApt;
  };
  const updateAppointmentStatus = async (id, newStatus) => {
    await appointmentService.updateAppointmentStatus(id, newStatus);
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a)));
  };
  const deleteAppointment = async (id) => {
    await appointmentService.deleteAppointment(id);
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };
  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        loading,
        fetchAppointments,
        createAppointment,
        rescheduleAppointment,
        updateAppointmentStatus,
        deleteAppointment,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};
export const useAppointmentsContext = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointmentsContext must be used within an AppointmentProvider');
  }
  return context;
};
export default AppointmentContext;