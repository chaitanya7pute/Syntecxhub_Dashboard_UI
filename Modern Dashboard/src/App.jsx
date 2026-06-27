import React, { useState, useMemo } from 'react';
import { LayoutDashboard, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, Filter, Bell, Search, Globe } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// Comprehensive dataset for MANGOS tech companies
const COMPANY_DATASETS = {
  Meta: {
    name: "Meta Platforms, Inc.",
    revenue: "$36.46 B",
    revenueChange: "+27.3%",
    revenueUp: true,
    activeUsers: "3.24 B",
    usersChange: "+7.1%",
    usersUp: true,
    adImpressions: "4,120 M",
    adChange: "-2.4%",
    adUp: false,
    chartData: [
      { time: 'Q1-25', metric: 28000 },
      { time: 'Q2-25', metric: 32000 },
      { time: 'Q3-25', metric: 34100 },
      { time: 'Q4-25', metric: 40100 },
      { time: 'Q1-26', metric: 36460 },
    ]
  },
  Apple: {
    name: "Apple Inc.",
    revenue: "$90.75 B",
    revenueChange: "-4.3%",
    revenueUp: false,
    activeUsers: "2.20 B",
    usersChange: "+9.5%",
    usersUp: true,
    adImpressions: "1,840 M",
    adChange: "+12.1%",
    adUp: true,
    chartData: [
      { time: 'Q1-25', metric: 119500 },
      { time: 'Q2-25', metric: 94800 },
      { time: 'Q3-25', metric: 81800 },
      { time: 'Q4-25', metric: 89500 },
      { time: 'Q1-26', metric: 90750 },
    ]
  },
  Netflix: {
    name: "Netflix, Inc.",
    revenue: "$9.37 B",
    revenueChange: "+14.8%",
    revenueUp: true,
    activeUsers: "269.6 M",
    usersChange: "+16.0%",
    usersUp: true,
    adImpressions: "890 M",
    adChange: "+34.2%",
    adUp: true,
    chartData: [
      { time: 'Q1-25', metric: 8160 },
      { time: 'Q2-25', metric: 8180 },
      { time: 'Q3-25', metric: 8540 },
      { time: 'Q4-25', metric: 8830 },
      { time: 'Q1-26', metric: 9370 },
    ]
  },
  Google: {
    name: "Alphabet Inc.",
    revenue: "$80.54 B",
    revenueChange: "+15.4%",
    revenueUp: true,
    activeUsers: "4.95 B",
    usersChange: "+5.2%",
    usersUp: true,
    adImpressions: "7,890 M",
    adChange: "+8.7%",
    adUp: true,
    chartData: [
      { time: 'Q1-25', metric: 69780 },
      { time: 'Q2-25', metric: 74600 },
      { time: 'Q3-25', metric: 76690 },
      { time: 'Q4-25', metric: 86310 },
      { time: 'Q1-26', metric: 80540 },
    ]
  },
  OpenAI: {
    name: "OpenAI Global LLC",
    revenue: "$3.40 B",
    revenueChange: "+84.6%",
    revenueUp: true,
    activeUsers: "220.0 M",
    usersChange: "+42.3%",
    usersUp: true,
    adImpressions: "950 M",
    adChange: "+110.5%",
    adUp: true,
    chartData: [
      { time: 'Q1-25', metric: 850 },
      { time: 'Q2-25', metric: 1300 },
      { time: 'Q3-25', metric: 2100 },
      { time: 'Q4-25', metric: 2900 },
      { time: 'Q1-26', metric: 3400 },
    ]
  },
  Salesforce: {
    name: "Salesforce, Inc.",
    revenue: "$9.13 B",
    revenueChange: "+11.0%",
    revenueUp: true,
    activeUsers: "72.4 M",
    usersChange: "+3.8%",
    usersUp: true,
    adImpressions: "1,120 M",
    adChange: "+5.1%",
    adUp: true,
    chartData: [
      { time: 'Q1-25', metric: 8250 },
      { time: 'Q2-25', metric: 8600 },
      { time: 'Q3-25', metric: 8720 },
      { time: 'Q4-25', metric: 9290 },
      { time: 'Q1-26', metric: 9130 },
    ]
  }
};

export default function App() {
  const [selectedCompany, setSelectedCompany] = useState('Meta');
  const [inspectedMetric, setInspectedMetric] = useState(null);

  // Automatically fetch data based on dropdown choice
  const currentData = useMemo(() => COMPANY_DATASETS[selectedCompany], [selectedCompany]);

  return (
    <div className="flex h-screen bg-[#090d16] text-slate-200 font-sans overflow-hidden">
      
      {/* SIDE NAVIGATION BAR */}
      <aside className="w-64 bg-[#0d121f] border-r border-slate-800/80 p-5 hidden md:flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8 px-2 py-1">
            <div className="h-8 w-8 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/30">M</div>
            <span className="text-base font-bold tracking-tight text-white">MANGOS Index</span>
          </div>
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 font-medium">
              <LayoutDashboard size={16} /> Market Intelligence
            </a>
          </nav>
        </div>
        <div className="text-xs text-slate-500 px-3">v2.0.0 // Global Terminal</div>
      </aside>

      {/* MAIN CONTAINER FRAME */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* INTERACTIVE TOP CONTROLS */}
        <header className="bg-[#0d121f]/80 border-b border-slate-800/60 px-8 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur">
          <div className="relative w-64">
            <Search className="absolute left-3 top-2.5 text-slate-500 w-3.5 h-3.5" />
            <input type="text" placeholder="Search tickers or values..." className="w-full bg-[#131926] border border-slate-800 rounded-xl pl-9 pr-4 py-1.5 text-xs outline-none focus:border-indigo-500/40 transition" />
          </div>
          <div className="flex items-center gap-4">
            
            {/* COMPACT MANGOS FILTER SELECTOR */}
            <div className="flex items-center bg-[#131926] border border-slate-800 rounded-xl px-2.5 py-1.5 gap-2 text-xs">
              <Filter size={12} className="text-indigo-400" />
              <select 
                className="bg-transparent outline-none cursor-pointer text-slate-300 font-bold pr-1" 
                value={selectedCompany} 
                onChange={(e) => {
                  setSelectedCompany(e.target.value);
                  setInspectedMetric(null); // Clear active item inspections on switch
                }}
              >
                <option value="Meta" className="bg-[#0d121f]">Meta Platforms</option>
                <option value="Apple" className="bg-[#0d121f]">Apple Inc.</option>
                <option value="Netflix" className="bg-[#0d121f]">Netflix Media</option>
                <option value="Google" className="bg-[#0d121f]">Google Alphabet</option>
                <option value="OpenAI" className="bg-[#0d121f]">OpenAI Labs</option>
                <option value="Salesforce" className="bg-[#0d121f]">Salesforce CRM</option>
              </select>
            </div>
            <Bell size={16} className="text-slate-400" />
          </div>
        </header>

        {/* WORKSPACE DATA GRID */}
        <div className="p-8 space-y-6 max-w-6xl w-full mx-auto">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">{currentData.name}</h1>
            <p className="text-xs text-slate-400 mt-0.5">Live fiscal analysis performance matrix dashboard.</p>
          </div>

          {/* DYNAMIC METRIC KPI TILES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* CARD 1: REVENUE */}
            <div onClick={() => setInspectedMetric({ title: 'Quarterly Revenue Performance', val: currentData.revenue, core: 'FINANCIAL_REVENUE' })} className="bg-[#0d121f] border border-slate-800/80 p-5 rounded-2xl cursor-pointer hover:border-slate-700/80 transition duration-150">
              <div className="flex items-center justify-between text-slate-400 text-[11px] font-bold tracking-wider uppercase">Quarterly Revenue <DollarSign size={14} className="text-indigo-400" /></div>
              <div className="text-2xl font-bold text-white mt-2">{currentData.revenue}</div>
              <div className={`text-[10px] mt-2 flex items-center gap-0.5 font-medium ${currentData.revenueUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {currentData.revenueUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {currentData.revenueChange}
              </div>
            </div>

            {/* CARD 2: ACTIVE USER REACH */}
            <div onClick={() => setInspectedMetric({ title: 'Global Platform Active Reach', val: currentData.activeUsers, core: 'USER_REACH' })} className="bg-[#0d121f] border border-slate-800/80 p-5 rounded-2xl cursor-pointer hover:border-slate-700/80 transition duration-150">
              <div className="flex items-center justify-between text-slate-400 text-[11px] font-bold tracking-wider uppercase">Active User Base <Users size={14} className="text-violet-400" /></div>
              <div className="text-2xl font-bold text-white mt-2">{currentData.activeUsers}</div>
              <div className={`text-[10px] mt-2 flex items-center gap-0.5 font-medium ${currentData.usersUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {currentData.usersUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {currentData.usersChange}
              </div>
            </div>

            {/* CARD 3: OPERATIONS & ENGAGEMENT */}
            <div onClick={() => setInspectedMetric({ title: 'Ad Volume Impressions / API Loads', val: currentData.adImpressions, core: 'METRIC_TRAFFIC' })} className="bg-[#0d121f] border border-slate-800/80 p-5 rounded-2xl cursor-pointer hover:border-slate-700/80 transition duration-150">
              <div className="flex items-center justify-between text-slate-400 text-[11px] font-bold tracking-wider uppercase">Metric Operations <Activity size={14} className="text-cyan-400" /></div>
              <div className="text-2xl font-bold text-white mt-2">{currentData.adImpressions}</div>
              <div className={`text-[10px] mt-2 flex items-center gap-0.5 font-medium ${currentData.adUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {currentData.adUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {currentData.adChange}
              </div>
            </div>
          </div>

          {/* HISTORICAL REVENUE PROGRESSION GRAPH */}
          <div className="bg-[#0d121f] border border-slate-800/80 p-6 rounded-2xl">
            <h3 className="text-xs font-bold tracking-wider uppercase text-slate-400 mb-4">Fiscal Timeline Progression Velocity (USD in Millions)</h3>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentData.chartData}>
                  <defs>
                    <linearGradient id="glowMap" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.15} />
                  <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                  <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#0d121f', borderColor: '#1e293b', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="metric" stroke="#6366f1" strokeWidth={3} fill="url(#glowMap)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* DRILL-IN DETAIL INSPECTOR ACCORDION */}
          {inspectedMetric && (
            <div className="bg-indigo-950/20 border border-indigo-500/20 p-4 rounded-xl flex items-center justify-between transition-all duration-200 animate-fadeIn">
              <div>
                <span className="text-[9px] uppercase font-bold text-indigo-400 px-1.5 py-0.5 bg-indigo-500/10 rounded border border-indigo-500/20">{inspectedMetric.core}</span>
                <p className="text-xs text-white mt-1.5">Inspecting: <span className="text-indigo-400 font-bold">{inspectedMetric.title}</span> &rarr; Value token reading is <span className="text-emerald-400 font-bold">{inspectedMetric.val}</span></p>
              </div>
              <button onClick={() => setInspectedMetric(null)} className="text-[11px] text-slate-400 hover:text-white bg-[#131926] px-3 py-1 rounded-lg border border-slate-800 transition">Clear Inspect</button>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}