import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockDataService } from '../services/mockDataService';
import emailService from '../services/emailService';
import { toast } from 'react-toastify';
const HospitalContext = createContext(null);
export const HospitalProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [labReports, setLabReports] = useState([]);
  const [billing, setBilling] = useState([]);
  const [pharmacyStock, setPharmacyStock] = useState([]);
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userAccounts, setUserAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const loadHospitalData = async () => {
    try {
      setLoading(true);
      const [
        patientsData,
        doctorsData,
        aptsData,
        recordsData,
        prescsData,
        labData,
        billingData,
        pharmacyData,
        purchasesData,
        notifsData,
        usersData,
      ] = await Promise.all([
        mockDataService.getPatients(),
        mockDataService.getDoctors(),
        mockDataService.getAppointments(),
        mockDataService.getMedicalRecords(),
        mockDataService.getPrescriptions(),
        mockDataService.getLabReports(),
        mockDataService.getBilling(),
        mockDataService.getPharmacyStock(),
        mockDataService.getPurchaseHistory(),
        mockDataService.getNotifications(),
        mockDataService.getUserAccounts(),
      ]);
      setPatients(patientsData);
      setDoctors(doctorsData);
      setAppointments(aptsData);
      setMedicalRecords(recordsData);
      setPrescriptions(prescsData);
      setLabReports(labData);
      setBilling(billingData);
      setPharmacyStock(pharmacyData);
      setPurchaseHistory(purchasesData);
      setNotifications(notifsData);
      setUserAccounts(usersData);
    } catch (err) {
      toast.error('Failed to load hospital records.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadHospitalData();
  }, []);
  const triggerNotification = async (type, category, title, message) => {
    const updatedNotifs = await mockDataService.saveNotification({ type, category, title, message });
    setNotifications(updatedNotifs);
  };
  const markNotificationRead = async (id) => {
    const updated = await mockDataService.markNotificationRead(id);
    setNotifications(updated);
  };
  const markAllNotificationsRead = async () => {
    const updated = await mockDataService.markAllNotificationsRead();
    setNotifications(updated);
  };
  const deleteNotification = async (id) => {
    const updated = await mockDataService.deleteNotification(id);
    setNotifications(updated);
  };
  const clearAllNotifications = async () => {
    const updated = await mockDataService.clearAllNotifications();
    setNotifications(updated);
  };
  const savePatient = async (patientData) => {
    try {
      const updatedList = await mockDataService.savePatient(patientData);
      setPatients(updatedList);
      toast.success(patientData.id ? 'Patient updated successfully!' : 'New Patient registered successfully!');
      triggerNotification(
        patientData.id ? 'Patient Updated' : 'Patient Registered',
        'Patients',
        patientData.id ? 'Patient Record Updated' : 'New Patient Registration',
        `Patient ${patientData.name} (${patientData.id || 'NEW'}) profile ${patientData.id ? 'updated' : 'registered'} in central system.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to save patient.');
      return { success: false };
    }
  };
  const deletePatient = async (id) => {
    try {
      const updatedList = await mockDataService.deletePatient(id);
      setPatients(updatedList);
      toast.info('Patient record deleted.');
      triggerNotification(
        'Patient Deleted',
        'Patients',
        'Patient Profile Removed',
        `Patient #${id} record was removed from hospital database.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to delete patient.');
      return { success: false };
    }
  };
  const saveDoctor = async (doctorData) => {
    try {
      const updatedList = await mockDataService.saveDoctor(doctorData);
      setDoctors(updatedList);
      toast.success(doctorData.id ? 'Doctor details updated!' : 'Doctor added to directory!');
      triggerNotification(
        doctorData.id ? 'Doctor Updated' : 'Doctor Added',
        'Staff & Doctors',
        doctorData.id ? 'Doctor Information Updated' : 'New Medical Specialist Added',
        `${doctorData.name} (${doctorData.department || 'Specialist'}) ${doctorData.id ? 'updated' : 'added to medical directory'}.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to save doctor.');
      return { success: false };
    }
  };
  const deleteDoctor = async (id) => {
    try {
      const updatedList = await mockDataService.deleteDoctor(id);
      setDoctors(updatedList);
      toast.info('Doctor record removed.');
      triggerNotification(
        'Doctor Deleted',
        'Staff & Doctors',
        'Doctor Removed from Directory',
        `Doctor #${id} profile removed from active hospital staff.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to delete doctor.');
      return { success: false };
    }
  };
  const saveAppointment = async (appointmentData) => {
    try {
      const updatedList = await mockDataService.saveAppointment(appointmentData);
      setAppointments(updatedList);
      toast.success('Appointment scheduled successfully!');
      triggerNotification(
        'New Appointment',
        'Appointments',
        'New Appointment Booked',
        `${appointmentData.patientName} scheduled appointment with ${appointmentData.doctorName} for ${appointmentData.date}.`
      );
      const patient = patients.find(p => p.id === appointmentData.patientId || p.name === appointmentData.patientName);
      if (patient && patient.email) {
        emailService.sendAppointmentConfirmation(
          patient.name,
          patient.email,
          appointmentData.doctorName,
          appointmentData.date,
          appointmentData.time
        );
      }
      return { success: true };
    } catch (err) {
      toast.error('Failed to schedule appointment.');
      return { success: false };
    }
  };
  const rescheduleAppointment = async (id, newDate, newTime) => {
    try {
      const apt = appointments.find(a => a.id === id);
      if (!apt) return { success: false };
      const updated = { ...apt, date: newDate, time: newTime, status: 'Upcoming' };
      const updatedList = await mockDataService.saveAppointment(updated);
      setAppointments(updatedList);
      toast.success(`Appointment #${id} rescheduled to ${newDate} at ${newTime}`);
      triggerNotification(
        'Rescheduled Appointment',
        'Appointments',
        'Appointment Rescheduled',
        `Appointment #${id} for ${apt.patientName} moved to ${newDate} at ${newTime}.`
      );
      const patient = patients.find(p => p.id === apt.patientId || p.name === apt.patientName);
      if (patient && patient.email) {
        emailService.sendAppointmentConfirmation(patient.name, patient.email, apt.doctorName, newDate, newTime);
      }
      return { success: true };
    } catch (err) {
      toast.error('Failed to reschedule appointment.');
      return { success: false };
    }
  };
  const updateAppointmentStatus = async (id, status) => {
    try {
      const apt = appointments.find(a => a.id === id);
      if (!apt) return;
      const updated = { ...apt, status };
      const updatedList = await mockDataService.saveAppointment(updated);
      setAppointments(updatedList);
      toast.info(`Appointment #${id} status updated to ${status}`);
      triggerNotification(
        `Appointment ${status}`,
        'Appointments',
        `Appointment Status Updated to ${status}`,
        `Appointment #${id} for ${apt.patientName} status changed to ${status}.`
      );
      const patient = patients.find(p => p.id === apt.patientId || p.name === apt.patientName);
      if (patient && patient.email) {
        if (status === 'Cancelled') {
          emailService.sendAppointmentCancellation(patient.name, patient.email, apt.doctorName, apt.date);
        } else if (status === 'Confirmed' || status === 'Upcoming') {
          emailService.sendAppointmentConfirmation(patient.name, patient.email, apt.doctorName, apt.date, apt.time);
        }
      }
    } catch (err) {
      toast.error('Failed to update status.');
    }
  };
  const saveMedicalRecord = async (recordData) => {
    try {
      const updatedList = await mockDataService.saveMedicalRecord(recordData);
      setMedicalRecords(updatedList);
      toast.success(recordData.id ? 'Medical record updated!' : 'New Medical Record added!');
      triggerNotification(
        recordData.id ? 'Record Updated' : 'Record Created',
        'Medical Records',
        'Patient Clinical History Updated',
        `Diagnosis (${recordData.diagnosis}) recorded for ${recordData.patientName} by ${recordData.doctorName}.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to save medical record.');
      return { success: false };
    }
  };
  const savePrescription = async (prescData) => {
    try {
      const updatedList = await mockDataService.savePrescription(prescData);
      setPrescriptions(updatedList);
      toast.success(prescData.id ? 'Prescription updated!' : 'New Prescription issued!');
      triggerNotification(
        'Prescription Ready',
        'Prescriptions',
        'Digital Prescription Issued',
        `${prescData.doctorName} issued prescription #${prescData.id || 'NEW'} for ${prescData.patientName}.`
      );
      const patient = patients.find(p => p.id === prescData.patientId || p.name === prescData.patientName);
      if (patient && patient.email) {
        emailService.sendPrescriptionReady(patient.name, patient.email, prescData.doctorName);
      }
      return { success: true };
    } catch (err) {
      toast.error('Failed to save prescription.');
      return { success: false };
    }
  };
  const saveLabReport = async (labData) => {
    try {
      const updatedList = await mockDataService.saveLabReport(labData);
      setLabReports(updatedList);
      toast.success(labData.id ? 'Lab Report updated!' : 'New Lab Test request created!');
      triggerNotification(
        labData.status === 'Completed' ? 'Report Uploaded' : 'Lab Test Requested',
        'Lab Reports',
        labData.status === 'Completed' ? 'Lab Result Uploaded' : 'New Lab Test Requested',
        `Lab test ${labData.testName} for ${labData.patientName} ${labData.status === 'Completed' ? 'is now available for preview' : 'has been requested'}.`
      );
      if (labData.status === 'Completed') {
        const patient = patients.find(p => p.id === labData.patientId || p.name === labData.patientName);
        if (patient && patient.email) {
          emailService.sendLabReportNotification(patient.name, patient.email, labData.testName);
        }
      }
      return { success: true };
    } catch (err) {
      toast.error('Failed to save lab report.');
      return { success: false };
    }
  };
  const deleteLabReport = async (id) => {
    try {
      const updatedList = await mockDataService.deleteLabReport(id);
      setLabReports(updatedList);
      toast.info('Lab report record deleted.');
      triggerNotification(
        'Lab Report Deleted',
        'Lab Reports',
        'Lab Report Record Removed',
        `Lab report record #${id} was deleted from hospital database.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to delete lab report.');
      return { success: false };
    }
  };
  const saveBillingRecord = async (billingData) => {
    try {
      const updatedList = await mockDataService.saveBilling(billingData);
      setBilling(updatedList);
      toast.success('Invoice generated successfully!');
      triggerNotification(
        'Billing Pending',
        'Billing',
        'Invoice Issued',
        `Invoice #${billingData.id || 'NEW'} (₹${billingData.amount}) generated for ${billingData.patientName}.`
      );
      const patient = patients.find(p => p.id === billingData.patientId || p.name === billingData.patientName);
      if (patient && patient.email) {
        emailService.sendBillingInvoice(patient.name, patient.email, billingData.id || 'NEW', billingData.amount);
      }
      return { success: true };
    } catch (err) {
      toast.error('Failed to create invoice.');
      return { success: false };
    }
  };
  const markInvoicePaid = async (id) => {
    try {
      const bill = billing.find(b => b.id === id);
      if (!bill) return;
      const updated = { ...bill, status: 'Paid', receiptId: `RCP-${Date.now().toString().slice(-4)}` };
      const updatedList = await mockDataService.saveBilling(updated);
      setBilling(updatedList);
      toast.success(`Invoice #${id} payment recorded and receipt issued!`);
      triggerNotification(
        'Payment Received',
        'Billing',
        'Payment Confirmed & Receipt Issued',
        `Payment of ₹${bill.amount} confirmed for Invoice #${id} (${bill.patientName}).`
      );
    } catch (err) {
      toast.error('Failed to update payment status.');
    }
  };
  const saveMedicine = async (medData) => {
    try {
      const updatedList = await mockDataService.saveMedicine(medData);
      setPharmacyStock(updatedList);
      toast.success(medData.id ? 'Medicine stock updated!' : 'New medicine added to pharmacy inventory!');
      triggerNotification(
        'Stock Updated',
        'Pharmacy',
        'Pharmacy Inventory Changed',
        `${medData.name} stock set to ${medData.stockQuantity} units.`
      );
      if (medData.stockQuantity < 20) {
        toast.warning(`Low Stock Alert: ${medData.name} has only ${medData.stockQuantity} units left!`);
        triggerNotification(
          'Low Stock Warning',
          'Pharmacy',
          'Low Stock Inventory Alert',
          `Alert: ${medData.name} has only ${medData.stockQuantity} units remaining.`
        );
      }
      return { success: true };
    } catch (err) {
      toast.error('Failed to save medicine stock.');
      return { success: false };
    }
  };
  const deleteMedicine = async (id) => {
    try {
      const updatedList = await mockDataService.deleteMedicine(id);
      setPharmacyStock(updatedList);
      toast.info('Medicine removed from inventory.');
      triggerNotification(
        'Medicine Removed',
        'Pharmacy',
        'Medicine Removed from Inventory',
        `Medicine #${id} was deleted from pharmacy stock.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to remove medicine.');
      return { success: false };
    }
  };
  const saveUserAccount = async (userData) => {
    try {
      const updatedList = await mockDataService.saveUserAccount(userData);
      setUserAccounts(updatedList);
      toast.success('User account role updated successfully!');
      triggerNotification(
        'Role Updated',
        'User Access',
        'User Security Role Modified',
        `Security role for ${userData.name} updated to ${userData.role}.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to update user role.');
      return { success: false };
    }
  };
  const deleteUserAccount = async (id) => {
    try {
      const updatedList = await mockDataService.deleteUserAccount(id);
      setUserAccounts(updatedList);
      toast.info('User account deleted.');
      triggerNotification(
        'User Deleted',
        'User Access',
        'User Account Removed',
        `User account #${id} was deleted from system.`
      );
      return { success: true };
    } catch (err) {
      toast.error('Failed to delete user account.');
      return { success: false };
    }
  };
  const value = {
    patients,
    doctors,
    appointments,
    medicalRecords,
    prescriptions,
    labReports,
    billing,
    pharmacyStock,
    purchaseHistory,
    notifications,
    userAccounts,
    loading,
    savePatient,
    deletePatient,
    saveDoctor,
    deleteDoctor,
    saveAppointment,
    rescheduleAppointment,
    updateAppointmentStatus,
    saveMedicalRecord,
    savePrescription,
    saveLabReport,
    deleteLabReport,
    saveBillingRecord,
    markInvoicePaid,
    saveMedicine,
    deleteMedicine,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearAllNotifications,
    saveUserAccount,
    deleteUserAccount,
    refreshData: loadHospitalData,
  };
  return <HospitalContext.Provider value={value}>{children}</HospitalContext.Provider>;
};
export const useHospital = () => {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error('useHospital must be used within a HospitalProvider');
  }
  return context;
};
export default HospitalContext;