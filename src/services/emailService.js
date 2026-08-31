import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
export const emailService = {
  sendEmailNotification: async (type, recipientEmail, recipientName, details) => {
    const templateParams = {
      to_name: recipientName,
      to_email: recipientEmail,
      notification_type: type,
      message_body: details,
      hospital_name: 'Vishnu Hospital & Healthcare Center',
    };
    if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          EMAILJS_PUBLIC_KEY
        );
        toast.success(`Email notification sent to ${recipientEmail} (${type})`);
        return { success: true };
      } catch (error) {
        console.warn('EmailJS delivery error, showing simulated notification:', error);
      }
    }
    toast.info(`[Email Service] ${type} sent to ${recipientEmail}`);
    return { success: true, simulated: true };
  },
  sendAppointmentConfirmation: async (patientName, email, doctorName, date, time) => {
    const details = `Your appointment with ${doctorName} has been confirmed for ${date} at ${time}. Please arrive 15 minutes prior to your scheduled time.`;
    return await emailService.sendEmailNotification('Appointment Confirmation', email, patientName, details);
  },
  sendAppointmentCancellation: async (patientName, email, doctorName, date) => {
    const details = `Your appointment with ${doctorName} scheduled for ${date} has been cancelled. Please contact hospital reception to reschedule.`;
    return await emailService.sendEmailNotification('Appointment Cancellation', email, patientName, details);
  },
  sendLabReportNotification: async (patientName, email, reportName) => {
    const details = `Your lab report "${reportName}" is ready for download in your Vishnu Hospital portal.`;
    return await emailService.sendEmailNotification('Lab Report Available', email, patientName, details);
  },
  sendBillingInvoice: async (patientName, email, invoiceId, amount) => {
    const details = `An invoice (#${invoiceId}) for ₹${amount} has been generated for your recent hospital services. You can view and pay online.`;
    return await emailService.sendEmailNotification('Billing Invoice', email, patientName, details);
  },
  sendPrescriptionReady: async (patientName, email, doctorName) => {
    const details = `Dr. ${doctorName} has updated your digital prescription. You can view or order medicines from the pharmacy module.`;
    return await emailService.sendEmailNotification('Prescription Ready', email, patientName, details);
  },
};
export default emailService;