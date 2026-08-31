import mockDataService from './mockDataService';
import emailService from './emailService';
import { toast } from 'react-toastify';
export const billingService = {
  async getBilling() {
    try {
      return await mockDataService.getBilling();
    } catch (e) {
      console.error('Error fetching billing records:', e);
      return [];
    }
  },
  async saveBillingRecord(billData) {
    try {
      const list = await this.getBilling();
      const subtotal = (billData.consultationCharges || 0) + (billData.labCharges || 0) + (billData.pharmacyCharges || 0);
      const discountAmount = Math.round(subtotal * ((billData.discountPercent || 0) / 100));
      const taxableAmount = subtotal - discountAmount;
      const taxAmount = Math.round(taxableAmount * 0.18);
      const grandTotal = taxableAmount + taxAmount;
      const newBill = {
        id: `INV-${Date.now().toString().slice(-4)}`,
        date: new Date().toISOString().split('T')[0],
        status: 'Unpaid',
        discountAmount,
        taxAmount,
        amount: grandTotal,
        ...billData,
      };
      const updated = [newBill, ...list];
      mockDataService.saveDataset('vhms_billing', updated);
      emailService.sendInvoiceReceipt(newBill.patientName, 'patient@example.com', newBill.amount, newBill.id);
      toast.success(`Invoice ${newBill.id} generated successfully.`);
      return newBill;
    } catch (e) {
      toast.error('Failed to generate billing record.');
      throw e;
    }
  },
  async markInvoicePaid(id) {
    try {
      const list = await this.getBilling();
      const updated = list.map((b) => (b.id === id ? { ...b, status: 'Paid' } : b));
      mockDataService.saveDataset('vhms_billing', updated);
      toast.success(`Invoice (${id}) marked as PAID.`);
      return true;
    } catch (e) {
      toast.error('Failed to update payment status.');
      throw e;
    }
  },
  async deleteBill(id) {
    try {
      const list = await this.getBilling();
      const updated = list.filter((b) => b.id !== id);
      mockDataService.saveDataset('vhms_billing', updated);
      toast.success('Billing invoice removed.');
      return true;
    } catch (e) {
      toast.error('Failed to delete billing record.');
      throw e;
    }
  },
};
export default billingService;