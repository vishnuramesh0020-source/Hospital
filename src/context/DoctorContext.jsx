import React, { createContext, useContext, useState, useEffect } from 'react';
import doctorService from '../services/doctorService';
const DoctorContext = createContext();
export const DoctorProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchDoctors = async () => {
    setLoading(true);
    const data = await doctorService.getDoctors();
    setDoctors(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchDoctors();
  }, []);
  const createDoctor = async (doctorData) => {
    const created = await doctorService.createDoctor(doctorData);
    setDoctors((prev) => [created, ...prev]);
    return created;
  };
  const updateDoctor = async (id, doctorData) => {
    const updated = await doctorService.updateDoctor(id, doctorData);
    setDoctors((prev) => prev.map((d) => (d.id === id ? { ...d, ...doctorData } : d)));
    return updated;
  };
  const deleteDoctor = async (id) => {
    await doctorService.deleteDoctor(id);
    setDoctors((prev) => prev.filter((d) => d.id !== id));
  };
  return (
    <DoctorContext.Provider
      value={{
        doctors,
        loading,
        fetchDoctors,
        createDoctor,
        updateDoctor,
        deleteDoctor,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
};
export const useDoctors = () => {
  const context = useContext(DoctorContext);
  if (!context) {
    throw new Error('useDoctors must be used within a DoctorProvider');
  }
  return context;
};
export default DoctorContext;