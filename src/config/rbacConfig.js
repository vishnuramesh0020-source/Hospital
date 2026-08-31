export const ROLES = {
  ADMIN: 'Admin',
  DOCTOR: 'Doctor',
  RECEPTIONIST: 'Receptionist',
  PATIENT: 'Patient',
};
export const ACTIONS_LIST = [
  { key: 'read', label: 'Read / View' },
  { key: 'create', label: 'Create' },
  { key: 'update', label: 'Update / Edit' },
  { key: 'delete', label: 'Delete' },
  { key: 'export', label: 'Export' },
  { key: 'book_appointment', label: 'Book Appointment' },
  { key: 'cancel_appointment', label: 'Cancel Appointment' },
  { key: 'reschedule_appointment', label: 'Reschedule Appointment' },
];
export const PERMISSION_MATRIX = {
  [ROLES.ADMIN]: {
    dashboard: ['read', 'create', 'update', 'delete', 'export'],
    patients: ['read', 'create', 'update', 'delete', 'export'],
    doctors: ['read', 'create', 'update', 'delete', 'export'],
    appointments: ['read', 'create', 'update', 'delete', 'export', 'book_appointment', 'cancel_appointment', 'reschedule_appointment'],
    records: ['read', 'create', 'update', 'delete', 'export'],
    prescriptions: ['read', 'create', 'update', 'delete', 'export'],
    lab_reports: ['read', 'create', 'update', 'delete', 'export'],
    pharmacy: ['read', 'create', 'update', 'delete', 'export'],
    billing: ['read', 'create', 'update', 'delete', 'export'],
    notifications: ['read', 'create', 'update', 'delete', 'export'],
    reports: ['read', 'create', 'update', 'delete', 'export'],
    map: ['read'],
    admin_roles: ['read', 'create', 'update', 'delete', 'export'],
  },
  [ROLES.DOCTOR]: {
    dashboard: ['read'],
    patients: ['read'],
    doctors: ['read'],
    appointments: ['read', 'update', 'reschedule_appointment'],
    records: ['read', 'create', 'update'],
    prescriptions: ['read', 'create', 'update', 'export'],
    lab_reports: ['read', 'create'],
    pharmacy: ['read'],
    billing: [],
    notifications: ['read', 'update'],
    reports: ['read', 'export'],
    map: ['read'],
    admin_roles: [],
  },
  [ROLES.RECEPTIONIST]: {
    dashboard: ['read'],
    patients: ['read', 'create', 'update'],
    doctors: ['read'],
    appointments: ['read', 'create', 'update', 'delete', 'book_appointment', 'cancel_appointment', 'reschedule_appointment'],
    records: ['read'],
    prescriptions: ['read'],
    lab_reports: ['read'],
    pharmacy: ['read'],
    billing: ['read', 'create', 'update', 'export'],
    notifications: ['read', 'update'],
    reports: ['read', 'export'],
    map: ['read'],
    admin_roles: [],
  },
  [ROLES.PATIENT]: {
    dashboard: ['read'],
    doctors: ['read'],
    appointments: ['read', 'create', 'book_appointment', 'cancel_appointment', 'reschedule_appointment'],
    records: ['read'],
    prescriptions: ['read', 'export'],
    lab_reports: ['read'],
    billing: ['read', 'export'],
    notifications: ['read', 'update'],
    reports: ['read', 'export'],
    map: ['read'],
    patients: [],
    pharmacy: [],
    admin_roles: [],
  },
};
export const checkPermission = (role, moduleKey, action = 'read') => {
  if (!role || !PERMISSION_MATRIX[role]) return false;
  if (role === ROLES.ADMIN) return true;
  const modulePermissions = PERMISSION_MATRIX[role][moduleKey] || [];
  return modulePermissions.includes(action);
};