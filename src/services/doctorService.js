import mockDataService from './mockDataService';
import { toast } from 'react-toastify';
export const doctorService = {
  async getDoctors() {
    try {
      return await mockDataService.getDoctors();
    } catch (e) {
      console.error('Error fetching doctors:', e);
      return [];
    }
  },
  async getDoctorById(id) {
    const list = await this.getDoctors();
    return list.find((d) => d.id === id);
  },
  async createDoctor(doctorData) {
    try {
      const list = await this.getDoctors();
      const newDoctor = {
        id: doctorData.id || `DOC-${Date.now().toString().slice(-4)}`,
        rating: 4.8,
        status: 'Active',
        ...doctorData,
      };
      const updated = [newDoctor, ...list];
      mockDataService.saveDataset('vhms_doctors', updated);
      toast.success(`Dr. ${newDoctor.name} profile created successfully.`);
      return newDoctor;
    } catch (e) {
      toast.error('Failed to create doctor record.');
      throw e;
    }
  },
  async updateDoctor(id, doctorData) {
    try {
      const list = await this.getDoctors();
      const updated = list.map((d) => (d.id === id ? { ...d, ...doctorData } : d));
      mockDataService.saveDataset('vhms_doctors', updated);
      toast.success('Doctor profile updated successfully.');
      return { id, ...doctorData };
    } catch (e) {
      toast.error('Failed to update doctor record.');
      throw e;
    }
  },
  async deleteDoctor(id) {
    try {
      const list = await this.getDoctors();
      const updated = list.filter((d) => d.id !== id);
      mockDataService.saveDataset('vhms_doctors', updated);
      toast.success('Doctor record deleted.');
      return true;
    } catch (e) {
      toast.error('Failed to delete doctor record.');
      throw e;
    }
  },
};
export default doctorService;