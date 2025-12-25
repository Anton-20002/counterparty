
import React from 'react';
import { Counterparty, CounterpartyStatus, RiskLevel } from '../types';
import { ICONS } from '../constants';

interface CounterpartyTableProps {
  counterparties: Counterparty[];
  onSelect: (cp: Counterparty) => void;
}

const StatusBadge: React.FC<{ status: CounterpartyStatus }> = ({ status }) => {
  const styles = {
    [CounterpartyStatus.ACTIVE]: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    [CounterpartyStatus.PENDING]: 'bg-amber-50 text-amber-700 border-amber-100',
    [CounterpartyStatus.UNDER_REVIEW]: 'bg-blue-50 text-blue-700 border-blue-100',
    [CounterpartyStatus.BLOCKED]: 'bg-rose-50 text-rose-700 border-rose-100',
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      {status}
    </span>
  );
};

const RiskBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
  const styles = {
    [RiskLevel.LOW]: 'text-emerald-600',
    [RiskLevel.MEDIUM]: 'text-amber-600',
    [RiskLevel.HIGH]: 'text-orange-600',
    [RiskLevel.CRITICAL]: 'text-rose-600',
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-2 h-2 rounded-full bg-current ${styles[level]}`} />
      <span className={`text-xs font-semibold ${styles[level]}`}>{level}</span>
    </div>
  );
};

export const CounterpartyTable: React.FC<CounterpartyTableProps> = ({ counterparties, onSelect }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Counterparty</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">INN/KPP</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Risk Level</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Balance</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {counterparties.map((cp) => (
            <tr 
              key={cp.id} 
              className="hover:bg-slate-50 transition-colors cursor-pointer group"
              onClick={() => onSelect(cp)}
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    {cp.type === 'Legal Entity' ? <ICONS.Building2 size={20} /> : <ICONS.Users size={20} />}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{cp.name}</div>
                    <div className="text-xs text-slate-500">{cp.industry}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-slate-700">{cp.inn}</div>
                <div className="text-xs text-slate-400">{cp.kpp || 'N/A'}</div>
              </td>
              <td className="px-6 py-4">
                <StatusBadge status={cp.status} />
              </td>
              <td className="px-6 py-4">
                <RiskBadge level={cp.riskLevel} />
              </td>
              <td className="px-6 py-4">
                <div className={`text-sm font-bold ${cp.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {cp.balance.toLocaleString()} ₽
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-indigo-600 transition-all">
                  <ICONS.ChevronRight size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
