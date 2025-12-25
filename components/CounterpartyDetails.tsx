
import React, { useState } from 'react';
import { Counterparty } from '../types';
import { ICONS } from '../constants';
import { generateRiskAnalysis } from '../services/geminiService';

interface CounterpartyDetailsProps {
  counterparty: Counterparty;
  onClose: () => void;
}

export const CounterpartyDetails: React.FC<CounterpartyDetailsProps> = ({ counterparty, onClose }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAIAnalysis = async () => {
    setLoading(true);
    const result = await generateRiskAnalysis(counterparty);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-indigo-50/30">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200">
              <ICONS.Building2 size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{counterparty.name}</h2>
              <p className="text-slate-500 flex items-center gap-2">
                <span className="font-mono text-sm">ИНН: {counterparty.inn}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-sm uppercase">{counterparty.type}</span>
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-600 transition-colors"
          >
            <ICONS.Plus className="rotate-45" size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column: Info */}
            <div className="md:col-span-2 space-y-8">
              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ICONS.Briefcase size={16} /> Business Overview
                </h3>
                <div className="grid grid-cols-2 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Industry</label>
                    <p className="font-medium text-slate-900">{counterparty.industry}</p>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Account Manager</label>
                    <p className="font-medium text-slate-900">{counterparty.manager}</p>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs text-slate-400 mb-1">Registered Address</label>
                    <div className="flex items-start gap-2">
                      <ICONS.MapPin size={16} className="text-indigo-500 mt-1 shrink-0" />
                      <p className="text-sm text-slate-700 leading-relaxed">{counterparty.address}</p>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ICONS.Sparkles size={16} className="text-amber-500" /> AI Risk Assessment
                </h3>
                {analysis ? (
                  <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-xl prose prose-slate prose-sm max-w-none">
                    <div className="whitespace-pre-wrap text-slate-800 leading-relaxed">
                      {analysis}
                    </div>
                  </div>
                ) : (
                  <div className="bg-indigo-50 p-8 rounded-xl border border-dashed border-indigo-200 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-indigo-600 shadow-sm mb-4">
                      <ICONS.Sparkles size={24} />
                    </div>
                    <h4 className="font-bold text-indigo-900 mb-2">Get Intelligence Insights</h4>
                    <p className="text-slate-500 text-sm mb-6 max-w-xs">
                      Run a detailed risk analysis using Gemini AI to uncover hidden patterns and potential collaboration risks.
                    </p>
                    <button 
                      onClick={handleAIAnalysis}
                      disabled={loading}
                      className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <ICONS.Sparkles size={18} />
                          Generate Report
                        </>
                      )}
                    </button>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Financials & Contacts */}
            <div className="space-y-8">
              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Financial Health</h3>
                <div className="p-6 rounded-xl border border-slate-200 bg-white">
                  <div className="mb-6 text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-emerald-100 mb-2">
                      <span className="text-3xl font-bold text-slate-900">{counterparty.financialScore}</span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">Reliability Score</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Current Balance</span>
                      <span className={`font-bold ${counterparty.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {counterparty.balance.toLocaleString()} ₽
                      </span>
                    </div>
                    <div className="h-px bg-slate-100" />
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Risk Profile</span>
                      <span className="font-bold text-slate-900">{counterparty.riskLevel}</span>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Contact Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded bg-white flex items-center justify-center text-indigo-500">
                      <ICONS.Mail size={16} />
                    </div>
                    <div className="text-sm truncate">
                      <p className="text-xs text-slate-400">Email Address</p>
                      <p className="font-medium text-slate-700">{counterparty.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded bg-white flex items-center justify-center text-indigo-500">
                      <ICONS.Phone size={16} />
                    </div>
                    <div className="text-sm">
                      <p className="text-xs text-slate-400">Phone Number</p>
                      <p className="font-medium text-slate-700">{counterparty.phone}</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
          <button className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-white hover:shadow-sm rounded-lg transition-all border border-transparent hover:border-slate-200">
            Export PDF
          </button>
          <button className="px-4 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-all">
            Edit Counterparty
          </button>
        </div>
      </div>
    </div>
  );
};
