
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Layers, 
  CreditCard, 
  Settings, 
  Plus, 
  ChevronRight,
  TrendingUp,
  Thermometer,
  Wind,
  Wrench
} from 'lucide-react';
import { BUSINESS_INFO, SOCIAL_LINKS } from '../constants';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Leads & CRM', icon: Users },
    { name: 'Service Jobs', icon: Wrench },
    { name: 'Payments', icon: CreditCard },
    { name: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="p-8 space-y-8">
            <header className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Wayne HVAC Admin</h1>
                <p className="text-gray-500">Welcome back, Service Manager. 3 emergency calls pending.</p>
              </div>
              <div className="flex space-x-3">
                <button className="flex items-center space-x-2 bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors shadow-md">
                  <Plus size={18} />
                  <span>Dispatch Tech</span>
                </button>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Active Service Calls', value: '8', growth: 'Busy', icon: Wind, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Revenue (MTD)', value: '$34,500', growth: '+15%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Scheduled Maintenance', value: '42', growth: 'On Track', icon: Thermometer, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: 'Avg Response Time', value: '45m', growth: '-10m', icon: LayoutDashboard, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-2 ${stat.bg} ${stat.color} rounded-lg`}>
                      <stat.icon size={24} />
                    </div>
                    <span className={`text-xs font-bold ${stat.color} ${stat.bg} px-2 py-1 rounded-full`}>{stat.growth}</span>
                  </div>
                  <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-6">Recent Service Inquiries</h3>
                <div className="space-y-6">
                  {[
                    { name: 'James Smith', type: 'AC Repair', time: '2h ago', initial: 'JS' },
                    { name: 'Bob King', type: 'Furnace Noise', time: '4h ago', initial: 'BK' },
                    { name: 'Linda White', type: 'New Install Quote', time: '5h ago', initial: 'LW' },
                    { name: 'Mark T.', type: 'Maintenance', time: '1d ago', initial: 'MT' },
                  ].map((lead, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                          {lead.initial}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{lead.name}</p>
                          <p className="text-xs text-gray-500">{lead.type} • {lead.time}</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-blue-600">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-6">Technician Status</h3>
                <div className="space-y-6">
                  {[
                    { name: 'Dave M.', status: 'On Site', val: 100, color: 'bg-green-500' },
                    { name: 'Steve R.', status: 'En Route', val: 65, color: 'bg-blue-500' },
                    { name: 'Kevin L.', status: 'In Shop', val: 20, color: 'bg-gray-300' },
                  ].map((tech, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-gray-700">{tech.name} — {tech.status}</span>
                        <span className="text-gray-500">{tech.val}% Load</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className={`${tech.color} h-full rounded-full transition-all`} style={{width: `${tech.val}%`}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'Settings':
        return (
          <div className="p-8 space-y-8">
            <h1 className="text-2xl font-bold text-gray-900">Business Profile</h1>
            
            <section className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-100">
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">Location & Contact</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase">Business Name</label>
                    <p className="text-gray-900 font-medium">{BUSINESS_INFO.name}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase">Phone</label>
                    <p className="text-gray-900 font-medium">{BUSINESS_INFO.phone}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase">Service Email</label>
                    <p className="text-gray-900 font-medium">{BUSINESS_INFO.email}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase">Primary Region</label>
                    <p className="text-gray-900 font-medium">{BUSINESS_INFO.address}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">Dispatch Credentials</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-bold">HVAC</div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">Dispatch Portal Integrated</p>
                        <p className="text-xs text-gray-500">Connected to service@wayneheatingcooling.com</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-tighter">Live</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">Social Media Presence</h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(SOCIAL_LINKS).map(([key, url]) => (
                    <div key={key} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-white border border-gray-100 rounded-md flex items-center justify-center capitalize text-blue-400 font-bold text-xs">{key[0]}</div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-xs font-bold text-gray-400 uppercase">{key}</p>
                        <p className="text-sm text-gray-600 truncate">{url}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        );
      default:
        return (
          <div className="p-20 text-center">
            <p className="text-gray-400">Section details coming soon for Wayne HVAC Admin.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col fixed inset-y-0 left-0 z-50">
        <div className="p-6">
          <h2 className="text-white text-xl font-bold flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center mr-2 text-white">W</div>
            Wayne HVAC
          </h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.name 
                  ? 'bg-slate-800 text-white' 
                  : 'hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800">
            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center font-bold text-white">AM</div>
            <div>
              <p className="text-sm font-bold text-white">Admin Manager</p>
              <p className="text-xs text-slate-500">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>
      <main className="flex-1 ml-64 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
