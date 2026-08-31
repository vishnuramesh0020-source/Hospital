import React, { useState } from 'react';
import { useAuth, useHospital } from '../../context';
import { ROLES } from '../../config/rbacConfig';
import { Link } from 'react-router-dom';
import {
  FaUserShield,
  FaUserMd,
  FaUserPlus,
  FaUser,
  FaEdit,
  FaLock,
  FaPlus,
  FaUndo,
  FaArrowLeft,
  FaEye,
  FaTrashAlt,
  FaTimes,
  FaUserCheck,
} from 'react-icons/fa';

// SET THIS FLAG TO FALSE WHEN YOU WANT TO RESTORE ALL THE FULL DETAILS & FEATURES
const SHOW_COMING_SOON = false;

const CORE_ACTIONS = [
  { key: 'read', label: 'Read / View' },
  { key: 'create', label: 'Create' },
  { key: 'update', label: 'Update' },
  { key: 'delete', label: 'Delete' },
  { key: 'export', label: 'Export' },
];

const ManageRolesPage = () => {
  const { userAccounts, saveUserAccount, deleteUserAccount } = useHospital();
  const { currentRole, matrix, updateMatrixPermission, resetMatrix } = useAuth();
  const isPatient = currentRole === 'Patient';
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Users');
  const [selectedRoleTab, setSelectedRoleTab] = useState(ROLES.ADMIN);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: ROLES.ADMIN,
    department: 'Administration',
  });
  const isAdmin = currentRole === ROLES.ADMIN;
  const roleIcons = {
    [ROLES.ADMIN]: FaUserShield,
    [ROLES.DOCTOR]: FaUserMd,
    [ROLES.RECEPTIONIST]: FaUserPlus,
    [ROLES.PATIENT]: FaUser,
  };

  const handleOpenAdd = () => {
    setSelectedUser(null);
    setFormData({
      name: '',
      email: '',
      role: ROLES.DOCTOR,
      department: 'General Staff',
    });
    setIsModalOpen(true);
  };

  const handleEditUser = (u) => {
    setSelectedUser(u);
    setFormData({
      name: u.name,
      email: u.email,
      role: u.role,
      department: u.department || 'General',
    });
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete account "${name}" (${id})?`)) {
      await deleteUserAccount(id);
    }
  };

  const handleSubmitUser = async (e) => {
    e.preventDefault();
    await saveUserAccount({
      id: selectedUser ? selectedUser.id : null,
      ...formData,
    });
    setIsModalOpen(false);
  };

  const handleTogglePermission = (targetRole, moduleKey, actionKey, currentVal) => {
    updateMatrixPermission(targetRole, moduleKey, actionKey, !currentVal);
  };

  // COMING SOON PLACEHOLDER VIEW
  if (SHOW_COMING_SOON) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl max-w-lg w-full space-y-6 relative overflow-hidden">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <FaUserShield className="text-4xl" />
          </div>
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200/60 rounded-full font-bold text-[10px] uppercase tracking-wider">
              🚀 Under Development
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">User & Role Access Management</h2>
            <h3 className="text-lg font-bold text-blue-600">Coming Soon!</h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto pt-1">
              We are enhancing the granular RBAC permission matrix, user account management, and multi-role access control system. This feature will be available shortly.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100">
            <Link
              to={isPatient ? '/appointments' : '/dashboard'}
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-600/20 transition-all"
            >
              <FaArrowLeft className="text-xs" />
              <span>Return to Main Portal</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">User & Role Access Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Module 12 – User account directory, dynamic RBAC permission matrix, and role assignment
          </p>
        </div>

        <div className="flex space-x-2">
          {activeTab === 'Users' && isAdmin && (
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20"
            >
              <FaPlus />
              <span>Add Staff / User</span>
            </button>
          )}

          {activeTab === 'Permissions' && isAdmin && (
            <button
              onClick={() => resetMatrix()}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-sm"
              title="Reset RBAC Matrix to System Defaults"
            >
              <FaUndo />
              <span>Reset Matrix Defaults</span>
            </button>
          )}
        </div>
      </div>

      <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-xs flex space-x-2">
        <button
          onClick={() => setActiveTab('Users')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'Users' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FaUser />
          <span>User Accounts ({userAccounts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('Permissions')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'Permissions' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FaLock />
          <span>Dynamic RBAC Matrix</span>
        </button>
      </div>

      {activeTab === 'Users' ? (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
                <tr>
                  <th className="p-4">User ID</th>
                  <th className="p-4">Full Name & Email</th>
                  <th className="p-4">Assigned Role</th>
                  <th className="p-4">Department / Unit</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userAccounts.map((u) => {
                  const Icon = roleIcons[u.role] || FaUser;
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/80">
                      <td className="p-4 font-mono font-bold text-teal-700">{u.id}</td>
                      <td className="p-4">
                        <p className="font-bold text-slate-900">{u.name}</p>
                        <p className="text-[10px] text-slate-400">{u.email}</p>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-slate-100 text-slate-800 font-bold rounded-lg text-[10px]">
                          <Icon className="text-teal-600 shrink-0" />
                          <span>{u.role}</span>
                        </span>
                      </td>
                      <td className="p-4 text-slate-600">{u.department || 'General'}</td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => setViewingUser(u)}
                            className="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg text-xs"
                            title="View Account Details"
                          >
                            <FaEye />
                          </button>
                          {isAdmin && (
                            <button
                              onClick={() => handleEditUser(u)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs"
                              title="Edit User Account & Role"
                            >
                              <FaEdit />
                            </button>
                          )}
                          {isAdmin && (
                            <button
                              onClick={() => handleDeleteUser(u.id, u.name)}
                              className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs"
                              title="Delete User Account"
                            >
                              <FaTrashAlt />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex space-x-2 bg-white p-2 rounded-2xl border border-slate-100">
            {Object.values(ROLES).map((roleName) => (
              <button
                key={roleName}
                onClick={() => setSelectedRoleTab(roleName)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedRoleTab === roleName
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {roleName} Permissions
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 p-6 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900">
              Permission Matrix for: <span className="text-teal-700">{selectedRoleTab}</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="p-3">Module Name</th>
                    {CORE_ACTIONS.map((a) => (
                      <th key={a.key} className="p-3 text-center">
                        {a.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Object.keys(matrix[selectedRoleTab] || {}).map((moduleKey) => (
                    <tr key={moduleKey} className="hover:bg-slate-50/80">
                      <td className="p-3 font-bold text-slate-800 capitalize">{moduleKey.replace('_', ' ')}</td>
                      {CORE_ACTIONS.map((a) => {
                        const moduleObj = matrix[selectedRoleTab][moduleKey] || [];
                        const isChecked = Array.isArray(moduleObj)
                          ? moduleObj.includes(a.key)
                          : Boolean(moduleObj[a.key]);

                        return (
                          <td key={a.key} className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={!isAdmin || selectedRoleTab === ROLES.ADMIN}
                              onChange={() =>
                                handleTogglePermission(selectedRoleTab, moduleKey, a.key, isChecked)
                              }
                              className="w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500 cursor-pointer disabled:cursor-not-allowed"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-100 shadow-2xl space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">
              {selectedUser ? 'Edit User Account & Role' : 'Create Staff / User Account'}
            </h3>

            <form onSubmit={handleSubmitUser} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                >
                  {Object.values(ROLES).map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-semibold text-xs"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl font-semibold text-xs shadow-md"
                >
                  Save User Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {viewingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-100 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <span className="p-2 bg-teal-50 text-teal-700 rounded-xl font-bold font-mono text-xs">
                  {viewingUser.id}
                </span>
                <h3 className="text-base font-extrabold text-slate-900">User Account Profile</h3>
              </div>
              <button
                onClick={() => setViewingUser(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center space-x-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <div className="w-10 h-10 bg-teal-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                  {viewingUser.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{viewingUser.name}</h4>
                  <p className="text-slate-500 font-mono">{viewingUser.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Assigned Security Role</span>
                  <span className="font-bold text-teal-700 text-xs mt-0.5 inline-block px-2 py-0.5 bg-teal-50 rounded-md border border-teal-200">
                    {viewingUser.role}
                  </span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Department / Unit</span>
                  <span className="font-bold text-slate-800 text-xs mt-0.5 inline-block">
                    {viewingUser.department || 'General Staff'}
                  </span>
                </div>
              </div>

              <div className="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-900 flex items-center space-x-1.5">
                  <FaUserCheck className="text-emerald-600" />
                  <span>Account Authorization Status</span>
                </span>
                <span className="px-2.5 py-0.5 bg-emerald-600 text-white font-bold rounded-full text-[10px]">
                  Active Verified
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                onClick={() => setViewingUser(null)}
                className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-xs"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRolesPage;