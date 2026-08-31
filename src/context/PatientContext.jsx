import React, { createContext, useContext, useState, useEffect } from 'react';
import patientService from '../services/patientService';
const PatientContext = createContext();
export const PatientProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchPatients = async () => {
    setLoading(true);
    const data = await patientService.getPatients();
    setPatients(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchPatients();
  }, []);
  const createPatient = async (patientData) => {
    const created = await patientService.createPatient(patientData);
    setPatients((prev) => [created, ...prev]);
    return created;
  };
  const updatePatient = async (id, patientData) => {
    const updated = await patientService.updatePatient(id, patientData);
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, ...patientData } : p)));
    return updated;
  };
  const deletePatient = async (id) => {
    await patientService.deletePatient(id);
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };
  return (
    <PatientContext.Provider
      value={{
        patients,
        loading,
        fetchPatients,
        createPatient,
        updatePatient,
        deletePatient,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};
export const usePatients = () => {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
};
export default PatientContext;