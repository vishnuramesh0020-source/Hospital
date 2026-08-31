import React, { createContext, useContext, useState, useEffect } from 'react';
import userService from '../services/userService';
const UserContext = createContext();
export const UserProvider = ({ children }) => {
  const [userAccounts, setUserAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchUsers = async () => {
    setLoading(true);
    const data = await userService.getUserAccounts();
    setUserAccounts(data);
    setLoading(false);
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  const createUserAccount = async (userData) => {
    const created = await userService.createUserAccount(userData);
    setUserAccounts((prev) => [created, ...prev]);
    return created;
  };
  const updateUserRole = async (id, role) => {
    await userService.updateUserRole(id, role);
    setUserAccounts((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
  };
  const deleteUserAccount = async (id) => {
    await userService.deleteUserAccount(id);
    setUserAccounts((prev) => prev.filter((u) => u.id !== id));
  };
  return (
    <UserContext.Provider
      value={{
        userAccounts,
        loading,
        fetchUsers,
        createUserAccount,
        updateUserRole,
        deleteUserAccount,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
export const useUsersContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsersContext must be used within a UserProvider');
  }
  return context;
};
export default UserContext;