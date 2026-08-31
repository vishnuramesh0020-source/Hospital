import mockDataService from './mockDataService';
import { toast } from 'react-toastify';
export const patientService = {
  async getPatients() {
    try {
      return await mockDataService.getPatients();
    } catch (e) {
      console.error('Error fetching patients:', e);
      return [];
    }
  },
  async getPatientById(id) {
    const list = await this.getPatients();
    return list.find((p) => p.id === id);
  },
  async createPatient(patientData) {
    try {
      const list = await this.getPatients();
      const newPatient = {
        id: patientData.id || `PAT-${Date.now().toString().slice(-4)}`,
        ...patientData,
        registeredDate: new Date().toISOString().split('T')[0],
      };
      const updated = [newPatient, ...list];
      mockDataService.saveDataset('vhms_patients', updated);
      toast.success(`Patient ${newPatient.name} registered successfully.`);
      return newPatient;
    } catch (e) {
      toast.error('Failed to create patient record.');
      throw e;
    }
  },
  async updatePatient(id, patientData) {
    try {
      const list = await this.getPatients();
      const updated = list.map((p) => (p.id === id ? { ...p, ...patientData } : p));
      mockDataService.saveDataset('vhms_patients', updated);
      toast.success('Patient profile updated successfully.');
      return { id, ...patientData };
    } catch (e) {
      toast.error('Failed to update patient record.');
      throw e;
    }
  },
  async deletePatient(id) {
    try {
      const list = await this.getPatients();
      const updated = list.filter((p) => p.id !== id);
      mockDataService.saveDataset('vhms_patients', updated);
      toast.success('Patient record removed.');
      return true;
    } catch (e) {
      toast.error('Failed to delete patient record.');
      throw e;
    }
  },
  async searchPatients(query) {
    const term = (query || '').toLowerCase();
    const list = await this.getPatients();
    return list.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.id.toLowerCase().includes(term) ||
        p.mobile?.includes(term)
    );
  },
};
export default patientService;