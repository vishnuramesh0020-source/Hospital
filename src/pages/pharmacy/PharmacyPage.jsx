import React, { useState } from 'react';
import { useAuth, useHospital } from '../../context';
import { exportToExcel } from '../../utils/excelExporter';
import {
  FaPills,
  FaPlus,
  FaSearch,
  FaFilter,
  FaExclamationTriangle,
  FaEdit,
  FaTrashAlt,
  FaFileExcel,
  FaBoxes,
  FaHistory,
} from 'react-icons/fa';
const PharmacyPage = () => {
  const { pharmacyStock, purchaseHistory, saveMedicine, deleteMedicine } = useHospital();
  const { hasPermission } = useAuth();
  const [activeTab, setActiveTab] = useState('Stock'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Antibiotics',
    unitPrice: 20,
    stockQuantity: 100,
    reorderLevel: 20,
    supplierName: 'Cipla Healthcare',
    supplierContact: '+91 22 5544 3322',
    expiryDate: '2028-12-31',
  });
  const canCreate = hasPermission('pharmacy', 'create');
  const canDelete = hasPermission('pharmacy', 'delete');
  const canExport = hasPermission('pharmacy', 'export');
  const lowStockCount = pharmacyStock.filter((m) => m.stockQuantity < (m.reorderLevel || 20)).length;
  const filteredStock = pharmacyStock.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.supplierName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter ? m.category === categoryFilter : true;
    return matchesSearch && matchesCategory;
  });
  const handleOpenAdd = () => {
    setSelectedMedicine(null);
    setFormData({
      name: '',
      category: 'Antibiotics',
      unitPrice: 20,
      stockQuantity: 100,
      reorderLevel: 20,
      supplierName: 'Cipla Healthcare',
      supplierContact: '+91 22 5544 3322',
      expiryDate: '2028-12-31',
    });
    setIsModalOpen(true);
  };
  const handleOpenEdit = (med) => {
    setSelectedMedicine(med);
    setFormData(med);
    setIsModalOpen(true);
  };
  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to remove medicine record #${id}?`)) {
      deleteMedicine(id);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      id: selectedMedicine?.id,
    };
    await saveMedicine(payload);
    setIsModalOpen(false);
  };
  const exportExcelStock = () => {
    const headersMap = {
      id: 'Medicine ID',
      name: 'Medicine Name',
      category: 'Category',
      unitPrice: 'Unit Price (INR)',
      stockQuantity: 'Stock Quantity',
      reorderLevel: 'Reorder Level',
      supplierName: 'Supplier Name',
      expiryDate: 'Expiry Date',
    };
    exportToExcel('Vishnu_Hospital_Pharmacy_Inventory', pharmacyStock, headersMap);
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Pharmacy & Stock Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage medicine inventory, stock quantities, low stock alerts, suppliers, and purchase logs
          </p>
        </div>
        <div className="flex space-x-2">
          {canExport && (
            <button
              onClick={exportExcelStock}
              className="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-1.5 shadow-xs"
            >
              <FaFileExcel />
              <span>Export Stock Excel</span>
            </button>
          )}
          {canCreate && (
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/20"
            >
              <FaPlus />
              <span>Add Medicine Stock</span>
            </button>
          )}
        </div>
      </div>
      {lowStockCount > 0 && (
        <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl flex items-center justify-between text-xs text-rose-900 shadow-xs">
          <div className="flex items-center space-x-3">
            <div className="bg-rose-500 text-white p-2.5 rounded-xl shadow-xs">
              <FaExclamationTriangle className="text-lg" />
            </div>
            <div>
              <h4 className="font-bold text-rose-900">Attention: Low Stock Warning!</h4>
              <p className="text-[11px] text-rose-700 mt-0.5">
                There are <strong>{lowStockCount} medicines</strong> currently below the minimum reorder threshold (&lt;20 units).
              </p>
            </div>
          </div>
          <span className="bg-rose-600 text-white font-bold px-3 py-1 rounded-lg text-xs">
            {lowStockCount} Action Required
          </span>
        </div>
      )}
      <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-xs flex space-x-2 w-fit">
        <button
          onClick={() => setActiveTab('Stock')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'Stock' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FaBoxes />
          <span>Medicine Inventory ({pharmacyStock.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('History')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'History' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FaHistory />
          <span>Purchase History Log</span>
        </button>
      </div>
      {activeTab === 'Stock' ? (
        <>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <FaSearch className="absolute left-3.5 top-3 text-slate-400 text-xs" />
              <input
                type="text"
                placeholder="Search medicine name, category, or supplier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
            <div className="flex items-center space-x-2">
              <FaFilter className="text-slate-400 text-xs" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700"
              >
                <option value="">All Categories</option>
                <option value="Cardiac & Antihypertensive">Cardiac & Antihypertensive</option>
                <option value="Antidiabetics">Antidiabetics</option>
                <option value="Antibiotics">Antibiotics</option>
                <option value="Analgesics & Antipyretic">Analgesics & Antipyretic</option>
              </select>
            </div>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
                  <tr>
                    <th className="p-4">ID</th>
                    <th className="p-4">Medicine Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Unit Price</th>
                    <th className="p-4">Stock Quantity</th>
                    <th className="p-4">Supplier Information</th>
                    <th className="p-4">Expiry Date</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStock.map((med) => {
                    const isLowStock = med.stockQuantity < (med.reorderLevel || 20);
                    return (
                      <tr key={med.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-mono font-bold text-teal-700">{med.id}</td>
                        <td className="p-4 font-bold text-slate-900 flex items-center space-x-2">
                          <FaPills className="text-teal-600 shrink-0" />
                          <span>{med.name}</span>
                        </td>
                        <td className="p-4 text-slate-600">{med.category}</td>
                        <td className="p-4 font-semibold text-slate-800">₹{med.unitPrice}</td>
                        <td className="p-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full font-extrabold text-xs border ${
                              isLowStock
                                ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                                : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            }`}
                          >
                            {med.stockQuantity} Units {isLowStock ? '(LOW STOCK)' : ''}
                          </span>
                        </td>
                        <td className="p-4 text-slate-600 text-[11px]">
                          <p className="font-semibold text-slate-800">{med.supplierName}</p>
                          <p className="text-[10px] text-slate-400">{med.supplierContact}</p>
                        </td>
                        <td className="p-4 text-slate-500 font-mono">{med.expiryDate}</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end space-x-1">
                            {canCreate && (
                              <button
                                onClick={() => handleOpenEdit(med)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs"
                                title="Edit Medicine Stock"
                              >
                                <FaEdit />
                              </button>
                            )}
                            {canDelete && (
                              <button
                                onClick={() => handleDelete(med.id)}
                                className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs"
                                title="Delete Medicine"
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
        </>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h3 className="font-bold text-xs text-slate-800">Pharmacy Inventory Procurement & Purchase Log</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-100">
                <tr>
                  <th className="p-4">Purchase ID</th>
                  <th className="p-4">Medicine Name</th>
                  <th className="p-4">Supplier Name</th>
                  <th className="p-4">Quantity Added</th>
                  <th className="p-4">Unit Cost</th>
                  <th className="p-4">Total Cost</th>
                  <th className="p-4">Purchase Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {purchaseHistory.map((pur) => (
                  <tr key={pur.id} className="hover:bg-slate-50">
                    <td className="p-4 font-mono font-bold text-teal-700">{pur.id}</td>
                    <td className="p-4 font-semibold text-slate-800">{pur.medicineName}</td>
                    <td className="p-4 text-slate-600">{pur.supplierName}</td>
                    <td className="p-4 font-bold text-slate-900">+{pur.quantityAdded} Units</td>
                    <td className="p-4 text-slate-700">₹{pur.unitCost}</td>
                    <td className="p-4 font-extrabold text-emerald-700">₹{pur.totalCost}</td>
                    <td className="p-4 text-slate-500">{pur.purchaseDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {selectedMedicine ? `Update Medicine Stock (${selectedMedicine.id})` : 'Add New Medicine to Stock'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Medicine Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Amoxicillin 500mg"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700"
                >
                  <option value="Antibiotics">Antibiotics</option>
                  <option value="Cardiac & Antihypertensive">Cardiac & Antihypertensive</option>
                  <option value="Antidiabetics">Antidiabetics</option>
                  <option value="Analgesics & Antipyretic">Analgesics & Antipyretic</option>
                  <option value="Vitamins & Supplements">Vitamins & Supplements</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Unit Price (₹)</label>
                  <input
                    type="number"
                    value={formData.unitPrice}
                    onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={formData.stockQuantity}
                    onChange={(e) => setFormData({ ...formData, stockQuantity: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Supplier Name</label>
                  <input
                    type="text"
                    value={formData.supplierName}
                    onChange={(e) => setFormData({ ...formData, supplierName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold"
                >
                  Save Medicine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default PharmacyPage;