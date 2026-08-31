import React from 'react';
const StatusBadge = ({ status }) => {
  const getBadgeStyle = () => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'confirmed':
      case 'paid':
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'pending':
      case 'processing':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'discharged':
      case 'cancelled':
      case 'inactive':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getBadgeStyle()}`}
    >
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current" />
      {status || 'Unknown'}
    </span>
  );
};
export default StatusBadge;