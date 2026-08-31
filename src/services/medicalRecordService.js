import mockDataService from './mockDataService';
import { toast } from 'react-toastify';
export const medicalRecordService = {
  async getMedicalRecords() {
    try {
      return await mockDataService.getMedicalRecords();
    } catch (e) {
      console.error('Error fetching medical records:', e);
      return [];
    }
  },
  async saveMedicalRecord(recordData) {
    try {
      const list = await this.getMedicalRecords();
      const isEdit = Boolean(recordData.id);
      let updated;
      if (isEdit) {
        updated = list.map((r) => (r.id === recordData.id ? { ...r, ...recordData } : r));
        toast.success('Medical record updated successfully.');
      } else {
        const newRecord = {
          id: `REC-${Date.now().toString().slice(-4)}`,
          date: new Date().toISOString().split('T')[0],
          ...recordData,
        };
        updated = [newRecord, ...list];
        toast.success('Medical history record added successfully.');
      }
      mockDataService.saveDataset('vhms_medical_records', updated);
      return updated;
    } catch (e) {
      toast.error('Failed to save medical record.');
      throw e;
    }
  },
  async deleteMedicalRecord(id) {
    try {
      const list = await this.getMedicalRecords();
      const updated = list.filter((r) => r.id !== id);
      mockDataService.saveDataset('vhms_medical_records', updated);
      toast.success('Medical record deleted.');
      return true;
    } catch (e) {
      toast.error('Failed to delete medical record.');
      throw e;
    }
  },
};
export default medicalRecordService;