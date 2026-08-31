import React, { createContext, useContext, useState, useEffect } from 'react';
import labService from '../services/labService';
const LabContext = createContext();
export const LabProvider = ({ children }) => {
  const [labReports, setLabReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchLabReports = async () => {
    setLoading(true);
    const data = await labService.getLabReports();
    setLabReports(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchLabReports();
  }, []);
  const saveLabReport = async (labData) => {
    const updated = await labService.saveLabReport(labData);
    setLabReports(updated);
    return updated;
  };
  const deleteLabReport = async (id) => {
    await labService.deleteLabReport(id);
    setLabReports((prev) => prev.filter((l) => l.id !== id));
  };
  return (
    <LabContext.Provider
      value={{
        labReports,
        loading,
        fetchLabReports,
        saveLabReport,
        deleteLabReport,
      }}
    >
      {children}
    </LabContext.Provider>
  );
};
export const useLabContext = () => {
  const context = useContext(LabContext);
  if (!context) {
    throw new Error('useLabContext must be used within a LabProvider');
  }
  return context;
};
export default LabContext;