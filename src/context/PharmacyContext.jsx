import React, { createContext, useContext, useState, useEffect } from 'react';
import pharmacyService from '../services/pharmacyService';
const PharmacyContext = createContext();
export const PharmacyProvider = ({ children }) => {
  const [pharmacyStock, setPharmacyStock] = useState([]);
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchPharmacyData = async () => {
    setLoading(true);
    const [stock, history] = await Promise.all([
      pharmacyService.getPharmacyStock(),
      pharmacyService.getPurchaseHistory(),
    ]);
    setPharmacyStock(stock);
    setPurchaseHistory(history);
    setLoading(false);
  };
  useEffect(() => {
    fetchPharmacyData();
  }, []);
  const savePharmacyMedicine = async (medData) => {
    const updated = await pharmacyService.savePharmacyMedicine(medData);
    setPharmacyStock(updated);
    return updated;
  };
  const deleteMedicine = async (id) => {
    await pharmacyService.deleteMedicine(id);
    setPharmacyStock((prev) => prev.filter((m) => m.id !== id));
  };
  return (
    <PharmacyContext.Provider
      value={{
        pharmacyStock,
        purchaseHistory,
        loading,
        fetchPharmacyData,
        savePharmacyMedicine,
        deleteMedicine,
      }}
    >
      {children}
    </PharmacyContext.Provider>
  );
};
export const usePharmacyContext = () => {
  const context = useContext(PharmacyContext);
  if (!context) {
    throw new Error('usePharmacyContext must be used within a PharmacyProvider');
  }
  return context;
};
export default PharmacyContext;