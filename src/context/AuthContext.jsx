import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { ROLES, PERMISSION_MATRIX } from '../config/rbacConfig';
const AuthContext = createContext();
const PREDEFINED_USERS = [
  {
    id: 'USR-001',
    name: 'Dr. Vishnu',
    email: 'admin@vishnuhospital.com',
    password: 'admin123',
    role: ROLES.ADMIN,
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200',
  },
  {
    id: 'USR-002',
    name: 'Dr. Sunita Rao',
    email: 'dr.sunita@vishnuhospital.com',
    password: 'doctor123',
    role: ROLES.DOCTOR,
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200',
  },
  {
    id: 'USR-003',
    name: 'Priya Sharma',
    email: 'reception@vishnuhospital.com',
    password: 'reception123',
    role: ROLES.RECEPTIONIST,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
  },
  {
    id: 'USR-004',
    name: 'Rajesh Sharma',
    email: 'patient@example.com',
    password: 'patient123',
    role: ROLES.PATIENT,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  },
];
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; 
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    let saved = localStorage.getItem('vhms_user');
    if (saved && (saved.includes('Vishnu Vardhan') || saved.includes('Dr. Dr. Vishnu'))) {
      saved = saved.replaceAll('Dr. Dr. Vishnu', 'Dr. Vishnu').replaceAll('Dr. Vishnu Vardhan', 'Dr. Vishnu').replaceAll('Vishnu Vardhan', 'Vishnu');
      localStorage.setItem('vhms_user', saved);
    }
    return saved ? JSON.parse(saved) : null;
  });
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('vhms_active_role') || user?.role || ROLES.ADMIN;
  });
  const [token, setToken] = useState(() => {
    return localStorage.getItem('vhms_token') || null;
  });
  const [matrix, setMatrix] = useState(() => {
    const saved = localStorage.getItem('vhms_matrix');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return PERMISSION_MATRIX;
      }
    }
    return PERMISSION_MATRIX;
  });
  const inactivityTimerRef = useRef(null);
  const switchRole = (newRole) => {
    setCurrentRole(newRole);
    localStorage.setItem('vhms_active_role', newRole);
    setUser((prev) => (prev ? { ...prev, role: newRole } : prev));
    toast.info(`Switched active portal perspective to: ${newRole}`);
  };
  const hasPermission = (moduleKey, action = 'read') => {
    if (!currentRole) return false;
    if (currentRole === ROLES.ADMIN) return true;
    const activeMatrix = matrix || PERMISSION_MATRIX;
    const roleMatrix = activeMatrix[currentRole] || PERMISSION_MATRIX[currentRole];
    if (!roleMatrix) return false;
    const modulePermissions = roleMatrix[moduleKey];
    if (!modulePermissions) return false;
    if (Array.isArray(modulePermissions)) {
      return modulePermissions.includes(action);
    }
    if (typeof modulePermissions === 'object') {
      return Boolean(modulePermissions[action]);
    }
    return Boolean(modulePermissions);
  };
  const updateMatrixPermission = (targetRole, moduleKey, action, isChecked) => {
    if (currentRole !== ROLES.ADMIN) {
      toast.error('Access Restricted: Only Admin has permission to modify the Permission Matrix!');
      return false;
    }
    setMatrix((prevMatrix) => {
      const roleMatrix = prevMatrix[targetRole] || {};
      const currentActions = roleMatrix[moduleKey] || [];
      let updatedActions = [...currentActions];
      if (isChecked && !updatedActions.includes(action)) {
        updatedActions.push(action);
      } else if (!isChecked && updatedActions.includes(action)) {
        updatedActions = updatedActions.filter((a) => a !== action);
      }
      const newMatrix = {
        ...prevMatrix,
        [targetRole]: {
          ...roleMatrix,
          [moduleKey]: updatedActions,
        },
      };
      localStorage.setItem('vhms_matrix', JSON.stringify(newMatrix));
      return newMatrix;
    });
    toast.success(`Updated ${targetRole} permission for ${moduleKey} [${action}]`);
    return true;
  };
  const resetMatrix = () => {
    if (currentRole !== ROLES.ADMIN) {
      toast.error('Only Admin can reset permission matrix defaults!');
      return;
    }
    setMatrix(PERMISSION_MATRIX);
    localStorage.removeItem('vhms_matrix');
    toast.success('Permission Matrix restored to system defaults.');
  };

  const logout = (reason = 'You have been logged out.') => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('vhms_user');
    localStorage.removeItem('vhms_token');
    localStorage.removeItem('vhms_active_role');
    toast.info(reason);
  };

  const resetInactivityTimer = () => {
    if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
    if (token) {
      inactivityTimerRef.current = setTimeout(() => {
        logout('Session expired due to 30 minutes of inactivity.');
      }, INACTIVITY_TIMEOUT_MS);
    }
  };

  useEffect(() => {
    const activityEvents = ['mousemove', 'keydown', 'scroll', 'click'];
    const handleUserActivity = () => resetInactivityTimer();
    activityEvents.forEach((evt) => window.addEventListener(evt, handleUserActivity));
    resetInactivityTimer();
    return () => {
      activityEvents.forEach((evt) => window.removeEventListener(evt, handleUserActivity));
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
    };
  }, [token]);
  const login = async (email, password) => {
    const inputEmail = (email || '').trim().toLowerCase();
    const inputPassword = (password || '').trim();
    let registeredUsers = [];
    try {
      const savedUsers = localStorage.getItem('vhms_registered_users');
      if (savedUsers) registeredUsers = JSON.parse(savedUsers);
    } catch (e) {
      console.error('Failed to parse registered users list.', e);
    }
    const allUsers = [...PREDEFINED_USERS, ...registeredUsers];
    const matchedUser = allUsers.find(
      (u) => u.email.toLowerCase() === inputEmail
    );
    if (!matchedUser) {
      toast.error('Account not registered! Only registered users can sign in. Please register first.');
      return { success: false, message: 'Account not registered' };
    }
    if (matchedUser.password && matchedUser.password !== inputPassword) {
      toast.error('Incorrect password. Please enter the password you created during registration.');
      return { success: false, message: 'Invalid password' };
    }
    const authToken = 'vhms_token_' + Date.now();
    const authUser = {
      id: matchedUser.id || 'USR-' + Date.now().toString().slice(-4),
      name: matchedUser.name || matchedUser.fullName || inputEmail.split('@')[0].toUpperCase(),
      email: matchedUser.email,
      role: matchedUser.role || ROLES.PATIENT,
      avatar: matchedUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    };
    setUser(authUser);
    setToken(authToken);
    setCurrentRole(authUser.role);
    localStorage.setItem('vhms_user', JSON.stringify(authUser));
    localStorage.setItem('vhms_token', authToken);
    localStorage.setItem('vhms_active_role', authUser.role);
    toast.success(`Welcome back, ${authUser.name}!`);
    return { success: true };
  };
  const register = async (userData) => {
    if (!userData.password) {
      toast.error('Password is required. Please enter your chosen password.');
      return { success: false, message: 'Password required' };
    }
    const roleSelected = userData.role || ROLES.PATIENT;
    const newUser = {
      id: 'USR-' + Date.now().toString().slice(-4),
      name: userData.fullName,
      email: userData.email.toLowerCase(),
      password: userData.password, 
      role: roleSelected,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
      createdAt: new Date().toISOString(),
      isFirstTimeUser: roleSelected === ROLES.PATIENT,
    };
    try {
      const existing = JSON.parse(localStorage.getItem('vhms_registered_users') || '[]');
      const updated = [newUser, ...existing.filter((u) => u.email !== newUser.email)];
      localStorage.setItem('vhms_registered_users', JSON.stringify(updated));
      if (roleSelected === ROLES.PATIENT) {
        const existingPatients = JSON.parse(localStorage.getItem('vhms_patients') || '[]');
        const newPatientRecord = {
          id: 'PAT-' + Math.floor(1000 + Math.random() * 9000),
          name: newUser.name,
          email: newUser.email,
          age: 30,
          gender: 'Male',
          bloodGroup: 'O+',
          mobile: '+91 98000 12345',
          address: 'Bangalore, India',
          status: 'Active',
          profileImage: newUser.avatar,
          medicalHistory: 'None Reported',
          allergies: 'None',
          insuranceDetails: 'Self Pay / General Health Insurance',
        };
        const updatedPatients = [newPatientRecord, ...existingPatients.filter((p) => p.email !== newUser.email)];
        localStorage.setItem('vhms_patients', JSON.stringify(updatedPatients));
      }
    } catch (e) {
      console.error('Failed to save user to registered list.', e);
    }
    const newToken = 'vhms_token_' + Date.now();
    setUser(newUser);
    setToken(newToken);
    setCurrentRole(roleSelected);
    localStorage.setItem('vhms_user', JSON.stringify(newUser));
    localStorage.setItem('vhms_token', newToken);
    localStorage.setItem('vhms_active_role', roleSelected);
    toast.success(`Registration successful! Welcome to Vishnu Hospital, ${newUser.name}.`);
    return { success: true };
  };
  const dismissFirstTimeWelcome = () => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, isFirstTimeUser: false };
      localStorage.setItem('vhms_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        currentRole,
        switchRole,
        hasPermission,
        matrix,
        updateMatrixPermission,
        resetMatrix,
        isAuthenticated: !!token,
        login,
        register,
        dismissFirstTimeWelcome,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
export default AuthContext;