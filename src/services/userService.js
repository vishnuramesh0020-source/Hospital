import mockDataService from './mockDataService';
import { toast } from 'react-toastify';
export const userService = {
  async getUserAccounts() {
    try {
      return await mockDataService.getUserAccounts();
    } catch (e) {
      console.error('Error fetching user accounts:', e);
      return [];
    }
  },
  async createUserAccount(userData) {
    try {
      const list = await this.getUserAccounts();
      const newUser = {
        id: `USR-${Date.now().toString().slice(-4)}`,
        status: 'Active',
        lastActive: 'Just now',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
        ...userData,
      };
      const updated = [newUser, ...list];
      mockDataService.saveDataset('vhms_user_accounts', updated);
      toast.success(`User account for ${newUser.name} created as ${newUser.role}.`);
      return newUser;
    } catch (e) {
      toast.error('Failed to create user account.');
      throw e;
    }
  },
  async updateUserRole(id, role) {
    try {
      const list = await this.getUserAccounts();
      const updated = list.map((u) => (u.id === id ? { ...u, role } : u));
      mockDataService.saveDataset('vhms_user_accounts', updated);
      toast.success(`User role updated to ${role}.`);
      return true;
    } catch (e) {
      toast.error('Failed to update user role.');
      throw e;
    }
  },
  async deleteUserAccount(id) {
    try {
      const list = await this.getUserAccounts();
      const updated = list.filter((u) => u.id !== id);
      mockDataService.saveDataset('vhms_user_accounts', updated);
      toast.success('User account deleted.');
      return true;
    } catch (e) {
      toast.error('Failed to delete user account.');
      throw e;
    }
  },
};
export default userService;
console.log('userService module loaded');