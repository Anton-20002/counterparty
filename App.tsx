
import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { MOCK_COUNTERPARTIES, ICONS } from './constants';
import { Counterparty, CounterpartyStatus, RiskLevel } from './types';
import { CounterpartyTable } from './components/CounterpartyTable';
import { CounterpartyDetails } from './components/CounterpartyDetails';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'counterparties'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCP, setSelectedCP] = useState<Counterparty | null>(null);

  const filteredCounterparties = useMemo(() => {
    return MOCK_COUNTERPARTIES.filter(cp => 
      cp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cp.inn.includes(searchQuery)
    );
  }, [searchQuery]);

  const stats = useMemo(() => {
    const totalBalance = MOCK_COUNTERPARTIES.reduce((acc, curr) => acc + curr.balance, 0);
    const activeCount = MOCK_COUNTERPARTIES.filter(c => c.status === CounterpartyStatus.ACTIVE).length;
    const criticalCount = MOCK_COUNTERPARTIES.filter(c => c.riskLevel === RiskLevel.CRITICAL).length;
    const avgScore = MOCK_COUNTERPARTIES.reduce((acc, curr) => acc + curr.financialScore, 0) / MOCK_COUNTERPARTIES.length;
    
    return { totalBalance, activeCount, criticalCount, avgScore };
  }, []);

  const riskData = useMemo(() => {
    const counts: Record<string, number> = {};
    MOCK_COUNTERPARTIES.forEach(cp => {
      counts[cp.riskLevel] = (counts[cp.riskLevel] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  const COLORS = ['#10b981', '#f59e0b', '#f97316', '#ef4444'];

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col fixed h-full z-10">
        <div className="p-6 flex items-center gap-3 text-white border-b border-slate-800">
          <div className="w-8 h-8 rounded bg-indigo-500 flex items-center justify-center font-bold text-xl">C</div>
          <span className="font-bold tracking-tight">Counterparty<span className="text-indigo-400">360</span></span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'hover:bg-slate-800 hover:text-slate-200'}`}
          >
            <ICONS.LayoutDashboard size={20} />
            <span className="font-medium text-sm">Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('counterparties')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${activeTab === 'counterparties' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'hover:bg-slate-800 hover:text-slate-200'}`}
          >
            <ICONS.Briefcase size={20} />
            <span className="font-medium text-sm">Counterparties</span>
          </button>
          <div className="pt-4 mt-4 border-t border-slate-800">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 hover:text-slate-200 transition-all text-sm font-medium">
              <ICONS.BarChart3 size={20} /> Analytics
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 hover:text-slate-200 transition-all text-sm font-medium">
              <ICONS.Settings size={20} /> Settings
            </button>
          </div>
        </nav>

        <div className="p-4 bg-slate-800/50 m-4 rounded-xl border border-slate-700/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <ICONS.Users size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Active Manager</p>
              <p className="text-sm text-white font-semibold">Alexey R.</p>
            </div>
          </div>
          <button className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs rounded-lg transition-all font-semibold">
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'dashboard' ? 'Overview' : 'Counterparty Registry'}
            </h1>
            <p className="text-slate-500 font-medium">Welcome back, manager. Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search INN or Name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl w-64 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
              />
            </div>
            <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-indigo-600 transition-all shadow-sm">
              <ICONS.Bell size={20} />
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' ? (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <ICONS.Briefcase size={24} />
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
                    <ICONS.ArrowUpRight size={12} /> +12%
                  </span>
                </div>
                <h3 className="text-slate-500 text-sm font-medium">Active Partners</h3>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.activeCount}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <ICONS.BarChart3 size={24} />
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
                    <ICONS.ArrowUpRight size={12} /> +5.4%
                  </span>
                </div>
                <h3 className="text-slate-500 text-sm font-medium">Total Balance</h3>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.totalBalance.toLocaleString()} ₽</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                    <ICONS.ShieldAlert size={24} />
                  </div>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-full flex items-center gap-1">
                    <ICONS.ArrowUpRight size={12} /> +1
                  </span>
                </div>
                <h3 className="text-slate-500 text-sm font-medium">Critical Risk</h3>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.criticalCount}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                    <ICONS.Clock size={24} />
                  </div>
                  <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full flex items-center gap-1">
                    Stable
                  </span>
                </div>
                <h3 className="text-slate-500 text-sm font-medium">Avg. Health Score</h3>
                <p className="text-2xl font-bold text-slate-900 mt-1">{Math.round(stats.avgScore)}/100</p>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-lg font-bold text-slate-900">Financial Activity</h2>
                  <select className="bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold px-3 py-1.5 focus:outline-none">
                    <option>Last 6 Months</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_COUNTERPARTIES.slice(0, 5)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                      <Tooltip 
                        contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                        cursor={{fill: '#f8fafc'}}
                      />
                      <Bar dataKey="balance" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-8">Risk Distribution</h2>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {riskData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 mt-4">
                  {riskData.map((item, i) => (
                    <div key={item.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}} />
                        <span className="text-slate-500 font-medium">{item.name}</span>
                      </div>
                      <span className="font-bold text-slate-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Table Preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Recent Counterparties</h2>
                <button 
                  onClick={() => setActiveTab('counterparties')}
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1"
                >
                  View All <ICONS.ChevronRight size={16} />
                </button>
              </div>
              <CounterpartyTable counterparties={MOCK_COUNTERPARTIES.slice(0, 3)} onSelect={setSelectedCP} />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200">
                  <ICONS.Plus size={18} /> New Counterparty
                </button>
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
                  <ICONS.Download size={18} /> Export List
                </button>
              </div>
              <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
                <ICONS.Filter size={18} /> Filters
              </button>
            </div>
            
            <CounterpartyTable 
              counterparties={filteredCounterparties} 
              onSelect={setSelectedCP} 
            />

            {filteredCounterparties.length === 0 && (
              <div className="py-20 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-4">
                  <ICONS.Search size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No counterparties found</h3>
                <p className="text-slate-500 max-w-xs">We couldn't find any results matching your current search parameters.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Details Modal */}
      {selectedCP && (
        <CounterpartyDetails 
          counterparty={selectedCP} 
          onClose={() => setSelectedCP(null)} 
        />
      )}
    </div>
  );
};

export default App;
