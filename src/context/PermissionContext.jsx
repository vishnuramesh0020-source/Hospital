import React, { createContext, useContext, useState, useEffect } from 'react';
import permissionService from '../services/permissionService';
const PermissionContext = createContext();
export const PermissionProvider = ({ children }) => {
  const [matrix, setMatrix] = useState(() => permissionService.getMatrix());
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'vhms_permission_matrix') {
        setMatrix(permissionService.getMatrix());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  const checkPermission = (role, moduleKey, action) => {
    return permissionService.hasPermission(matrix, role, moduleKey, action);
  };
  const updateMatrixPermission = (currentRole, targetRole, moduleKey, action, isAllowed) => {
    const updated = permissionService.updatePermission(
      matrix,
      currentRole,
      targetRole,
      moduleKey,
      action,
      isAllowed
    );
    setMatrix(updated);
  };
  const resetMatrix = (currentRole) => {
    const defaultMatrix = permissionService.resetToDefaults(currentRole);
    setMatrix(defaultMatrix);
  };
  return (
    <PermissionContext.Provider
      value={{
        matrix,
        checkPermission,
        updateMatrixPermission,
        resetMatrix,
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
};
export const usePermissionContext = () => {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error('usePermissionContext must be used within a PermissionProvider');
  }
  return context;
};
export default PermissionContext;