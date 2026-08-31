import React, { createContext, useContext, useState, useEffect } from 'react';
import billingService from '../services/billingService';
const BillingContext = createContext();
export const BillingProvider = ({ children }) => {
  const [billing, setBilling] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchBilling = async () => {
    setLoading(true);
    const data = await billingService.getBilling();
    setBilling(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchBilling();
  }, []);
  const saveBillingRecord = async (billData) => {
    const created = await billingService.saveBillingRecord(billData);
    setBilling((prev) => [created, ...prev]);
    return created;
  };
  const markInvoicePaid = async (id) => {
    await billingService.markInvoicePaid(id);
    setBilling((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Paid' } : b)));
  };
  const deleteBill = async (id) => {
    await billingService.deleteBill(id);
    setBilling((prev) => prev.filter((b) => b.id !== id));
  };
  return (
    <BillingContext.Provider
      value={{
        billing,
        loading,
        fetchBilling,
        saveBillingRecord,
        markInvoicePaid,
        deleteBill,
      }}
    >
      {children}
    </BillingContext.Provider>
  );
};
export const useBillingContext = () => {
  const context = useContext(BillingContext);
  if (!context) {
    throw new Error('useBillingContext must be used within a BillingProvider');
  }
  return context;
};
export default BillingContext;