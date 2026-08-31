import mockDataService from './mockDataService';
import { toast } from 'react-toastify';
export const pharmacyService = {
  async getPharmacyStock() {
    try {
      return await mockDataService.getPharmacyStock();
    } catch (e) {
      console.error('Error fetching pharmacy inventory:', e);
      return [];
    }
  },
  async getPurchaseHistory() {
    try {
      return await mockDataService.getPurchaseHistory();
    } catch (e) {
      console.error('Error fetching pharmacy purchase history:', e);
      return [];
    }
  },
  async savePharmacyMedicine(medData) {
    try {
      const list = await this.getPharmacyStock();
      const isEdit = Boolean(medData.id);
      let updated;
      if (isEdit) {
        updated = list.map((m) => (m.id === medData.id ? { ...m, ...medData } : m));
        toast.success('Medication stock updated.');
      } else {
        const newMed = {
          id: `MED-${Date.now().toString().slice(-4)}`,
          status: medData.quantity > 50 ? 'In Stock' : 'Low Stock',
          ...medData,
        };
        updated = [newMed, ...list];
        toast.success(`Medicine ${newMed.name} added to inventory.`);
      }
      mockDataService.saveDataset('vhms_pharmacy_stock', updated);
      return updated;
    } catch (e) {
      toast.error('Failed to save medication inventory.');
      throw e;
    }
  },
  async deleteMedicine(id) {
    try {
      const list = await this.getPharmacyStock();
      const updated = list.filter((m) => m.id !== id);
      mockDataService.saveDataset('vhms_pharmacy_stock', updated);
      toast.success('Medication item removed from inventory.');
      return true;
    } catch (e) {
      toast.error('Failed to delete medicine record.');
      throw e;
    }
  },
};
export default pharmacyService;