import mockDataService from './mockDataService';
import emailService from './emailService';
import { toast } from 'react-toastify';
export const appointmentService = {
  async getAppointments() {
    try {
      return await mockDataService.getAppointments();
    } catch (e) {
      console.error('Error fetching appointments:', e);
      return [];
    }
  },
  async createAppointment(aptData) {
    try {
      const list = await this.getAppointments();
      const newApt = {
        id: aptData.id || `APT-${Date.now().toString().slice(-4)}`,
        status: 'Upcoming',
        type: 'Routine Checkup',
        ...aptData,
      };
      const updated = [newApt, ...list];
      mockDataService.saveDataset('vhms_appointments', updated);
      emailService.sendAppointmentConfirmation(newApt.patientName, 'patient@example.com', newApt.date, newApt.doctorName);
      toast.success(`Appointment (${newApt.id}) booked successfully.`);
      return newApt;
    } catch (e) {
      toast.error('Failed to book appointment.');
      throw e;
    }
  },
  async rescheduleAppointment(id, newDate, newTime) {
    try {
      const list = await this.getAppointments();
      let targetApt = null;
      const updated = list.map((a) => {
        if (a.id === id) {
          targetApt = { ...a, date: newDate, time: newTime, status: 'Upcoming' };
          return targetApt;
        }
        return a;
      });
      mockDataService.saveDataset('vhms_appointments', updated);
      if (targetApt) {
        emailService.sendAppointmentRescheduled(targetApt.patientName, 'patient@example.com', newDate, newTime);
      }
      toast.info(`Appointment rescheduled to ${newDate} at ${newTime}`);
      return targetApt;
    } catch (e) {
      toast.error('Failed to reschedule appointment.');
      throw e;
    }
  },
  async updateAppointmentStatus(id, newStatus) {
    try {
      const list = await this.getAppointments();
      const updated = list.map((a) => (a.id === id ? { ...a, status: newStatus } : a));
      mockDataService.saveDataset('vhms_appointments', updated);
      toast.success(`Appointment status updated to ${newStatus}`);
      return true;
    } catch (e) {
      toast.error('Failed to update status.');
      throw e;
    }
  },
  async deleteAppointment(id) {
    try {
      const list = await this.getAppointments();
      const updated = list.filter((a) => a.id !== id);
      mockDataService.saveDataset('vhms_appointments', updated);
      toast.success('Appointment cancelled and removed.');
      return true;
    } catch (e) {
      toast.error('Failed to delete appointment.');
      throw e;
    }
  },
};
export default appointmentService;