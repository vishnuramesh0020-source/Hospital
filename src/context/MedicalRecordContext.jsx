import React, { createContext, useContext, useState, useEffect } from 'react';
import medicalRecordService from '../services/medicalRecordService';
const MedicalRecordContext = createContext();
export const MedicalRecordProvider = ({ children }) => {
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchMedicalRecords = async () => {
    setLoading(true);
    const data = await medicalRecordService.getMedicalRecords();
    setMedicalRecords(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchMedicalRecords();
  }, []);
  const saveMedicalRecord = async (recordData) => {
    const updatedRecords = await medicalRecordService.saveMedicalRecord(recordData);
    setMedicalRecords(updatedRecords);
    return updatedRecords;
  };
  const deleteMedicalRecord = async (id) => {
    await medicalRecordService.deleteMedicalRecord(id);
    setMedicalRecords((prev) => prev.filter((r) => r.id !== id));
  };
  return (
    <MedicalRecordContext.Provider
      value={{
        medicalRecords,
        loading,
        fetchMedicalRecords,
        saveMedicalRecord,
        deleteMedicalRecord,
      }}
    >
      {children}
    </MedicalRecordContext.Provider>
  );
};
export const useMedicalRecordsContext = () => {
  const context = useContext(MedicalRecordContext);
  if (!context) {
    throw new Error('useMedicalRecordsContext must be used within a MedicalRecordProvider');
  }
  return context;
};
export default MedicalRecordContext;