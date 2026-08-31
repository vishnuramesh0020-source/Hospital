import { PERMISSION_MATRIX, ROLES } from '../config/rbacConfig';
import { toast } from 'react-toastify';
const STORAGE_KEY = 'vhms_permission_matrix';
export const permissionService = {
  getMatrix() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved permission matrix, reverting to defaults.', e);
    }
    return PERMISSION_MATRIX;
  },
  saveMatrix(matrix) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(matrix));
    } catch (e) {
      console.error('Failed to persist permission matrix.', e);
    }
  },
  hasPermission(matrix, role, moduleKey, action) {
    if (!role || !moduleKey || !action) return false;
    if (role === ROLES.ADMIN) return true;
    const currentMatrix = matrix || this.getMatrix();
    const roleMatrix = currentMatrix[role] || PERMISSION_MATRIX[role];
    if (!roleMatrix) return false;
    const modulePermissions = roleMatrix[moduleKey];
    if (!modulePermissions) return false;
    if (Array.isArray(modulePermissions)) {
      return modulePermissions.includes(action);
    }
    return Boolean(modulePermissions[action]);
  },
  updatePermission(currentMatrix, currentRole, targetRole, moduleKey, action, isAllowed) {
    if (currentRole !== ROLES.ADMIN) {
      toast.error('Access Denied: Only Hospital Administrators can modify RBAC permissions.');
      return currentMatrix;
    }
    const currentModuleActions = currentMatrix[targetRole]?.[moduleKey] || [];
    let updatedActions = Array.isArray(currentModuleActions) ? [...currentModuleActions] : [];
    if (isAllowed) {
      if (!updatedActions.includes(action)) {
        updatedActions.push(action);
      }
    } else {
      updatedActions = updatedActions.filter((a) => a !== action);
    }
    const updatedMatrix = {
      ...currentMatrix,
      [targetRole]: {
        ...currentMatrix[targetRole],
        [moduleKey]: updatedActions,
      },
    };
    this.saveMatrix(updatedMatrix);
    toast.success(`Updated ${targetRole} permission for ${moduleKey} (${action})`);
    return updatedMatrix;
  },
  resetToDefaults(currentRole) {
    if (currentRole !== ROLES.ADMIN) {
      toast.error('Access Denied: Only Hospital Administrators can reset permissions.');
      return this.getMatrix();
    }
    this.saveMatrix(PERMISSION_MATRIX);
    toast.info('RBAC Permission Matrix reset to factory defaults.');
    return PERMISSION_MATRIX;
  },
  canAccessRoute(matrix, role, path) {
    if (role === ROLES.ADMIN) return true;
    if (path.startsWith('/admin') && role !== ROLES.ADMIN) return false;
    return true;
  },
};
export default permissionService;