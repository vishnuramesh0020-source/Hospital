import mockDataService from './mockDataService';
import emailService from './emailService';
import { toast } from 'react-toastify';
export const labService = {
  async getLabReports() {
    try {
      return await mockDataService.getLabReports();
    } catch (e) {
      console.error('Error fetching lab reports:', e);
      return [];
    }
  },
  async saveLabReport(labData) {
    try {
      const list = await this.getLabReports();
      const isEdit = Boolean(labData.id);
      let updated;
      if (isEdit) {
        updated = list.map((l) => (l.id === labData.id ? { ...l, ...labData } : l));
        toast.success('Lab report record updated.');
      } else {
        const newReport = {
          id: `LAB-${Date.now().toString().slice(-4)}`,
          date: new Date().toISOString().split('T')[0],
          status: 'Completed',
          ...labData,
        };
        updated = [newReport, ...list];
        emailService.sendLabResultNotification(newReport.patientName, 'patient@example.com', newReport.testName);
        toast.success('Lab diagnostic report uploaded successfully.');
      }
      mockDataService.saveDataset('vhms_lab_reports', updated);
      return updated;
    } catch (e) {
      toast.error('Failed to save lab report.');
      throw e;
    }
  },
  async deleteLabReport(id) {
    try {
      const list = await this.getLabReports();
      const updated = list.filter((l) => l.id !== id);
      mockDataService.saveDataset('vhms_lab_reports', updated);
      toast.success('Lab report deleted.');
      return true;
    } catch (e) {
      toast.error('Failed to delete lab report.');
      throw e;
    }
  },
};
export default labService;