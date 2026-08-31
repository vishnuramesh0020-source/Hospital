export const APP_NAME = 'Vishnu Hospital';
export const APP_TAGLINE = 'Super Specialty & Research Center';
export const HELPLINE_PHONE = '+91 80 2345 6789';
export const EMERGENCY_EMAIL = 'helpdesk@vishnuhospital.com';
export const DEPARTMENTS = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Radiology & Imaging',
  'Pathology & Biochemistry',
  'Emergency & Trauma',
  'General Surgery',
  'Endocrinology',
  'Gastroenterology',
];
export const APPOINTMENT_STATUSES = {
  UPCOMING: 'Upcoming',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  CONFIRMED: 'Confirmed',
};
export const BILLING_STATUSES = {
  PAID: 'Paid',
  PENDING: 'Pending',
  OVERDUE: 'Overdue',
};
export const LAB_STATUSES = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
};
export const API_ERROR_MESSAGES = {
  400: 'Bad Request. Please verify the submitted data format.',
  401: 'Unauthorized access session. Please log in again.',
  403: 'Forbidden. Your role does not have permission for this action.',
  404: 'Requested medical record or endpoint not found.',
  500: 'Internal Hospital Server Error. Please contact IT support.',
  NETWORK_ERROR: 'Network connection lost. Please check your internet connection.',
  TIMEOUT: 'Server response timed out. Please try again.',
};