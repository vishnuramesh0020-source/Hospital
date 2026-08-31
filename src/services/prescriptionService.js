import mockDataService from './mockDataService';
import emailService from './emailService';
import { toast } from 'react-toastify';
export const prescriptionService = {
  async getPrescriptions() {
    try {
      return await mockDataService.getPrescriptions();
    } catch (e) {
      console.error('Error fetching prescriptions:', e);
      return [];
    }
  },
  async savePrescription(prescData) {
    try {
      const list = await this.getPrescriptions();
      const isEdit = Boolean(prescData.id);
      let updated;
      if (isEdit) {
        updated = list.map((p) => (p.id === prescData.id ? { ...p, ...prescData } : p));
        toast.success('Prescription updated.');
      } else {
        const newPresc = {
          id: `RX-${Date.now().toString().slice(-4)}`,
          date: new Date().toISOString().split('T')[0],
          ...prescData,
        };
        updated = [newPresc, ...list];
        emailService.sendPrescriptionReady(newPresc.patientName, 'patient@example.com', newPresc.doctorName);
        toast.success('Clinical prescription issued successfully.');
      }
      mockDataService.saveDataset('vhms_prescriptions', updated);
      return updated;
    } catch (e) {
      toast.error('Failed to save prescription.');
      throw e;
    }
  },
  async deletePrescription(id) {
    try {
      const list = await this.getPrescriptions();
      const updated = list.filter((p) => p.id !== id);
      mockDataService.saveDataset('vhms_prescriptions', updated);
      toast.success('Prescription deleted.');
      return true;
    } catch (e) {
      toast.error('Failed to delete prescription.');
      throw e;
    }
  },
};
export default prescriptionService;