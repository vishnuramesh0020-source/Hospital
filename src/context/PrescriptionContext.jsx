import React, { createContext, useContext, useState, useEffect } from 'react';
import prescriptionService from '../services/prescriptionService';
const PrescriptionContext = createContext();
export const PrescriptionProvider = ({ children }) => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchPrescriptions = async () => {
    setLoading(true);
    const data = await prescriptionService.getPrescriptions();
    setPrescriptions(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchPrescriptions();
  }, []);
  const savePrescription = async (prescData) => {
    const updated = await prescriptionService.savePrescription(prescData);
    setPrescriptions(updated);
    return updated;
  };
  const deletePrescription = async (id) => {
    await prescriptionService.deletePrescription(id);
    setPrescriptions((prev) => prev.filter((p) => p.id !== id));
  };
  return (
    <PrescriptionContext.Provider
      value={{
        prescriptions,
        loading,
        fetchPrescriptions,
        savePrescription,
        deletePrescription,
      }}
    >
      {children}
    </PrescriptionContext.Provider>
  );
};
export const usePrescriptionsContext = () => {
  const context = useContext(PrescriptionContext);
  if (!context) {
    throw new Error('usePrescriptionsContext must be used within a PrescriptionProvider');
  }
  return context;
};
export default PrescriptionContext;