import { useAuth } from '../context';
export const usePermission = (moduleKey) => {
  const { hasPermission, currentRole } = useAuth();
  return {
    canRead: hasPermission(moduleKey, 'read'),
    canCreate: hasPermission(moduleKey, 'create'),
    canUpdate: hasPermission(moduleKey, 'update'),
    canDelete: hasPermission(moduleKey, 'delete'),
    canExport: hasPermission(moduleKey, 'export'),
    currentRole,
  };
};
export default usePermission;