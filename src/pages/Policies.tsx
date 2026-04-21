import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Home, FileText, Users, LogOut, Menu, X, ChevronLeft, Search } from 'lucide-react';
import { DashboardService } from '../services/dashboardService';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Policies', icon: FileText, path: '/policies' },
  { label: 'Notifications', icon: Bell, path: '/open-notification' },
  { label: 'Partnership', icon: Users, path: '/partnership' },
];

const PRODUCT_TABS = [
  { code: 'TR01', label: 'Travel' },
  { code: 'HM01', label: 'Home' },
  { code: 'MO01', label: 'Motor' },
  { code: 'DH01', label: 'Domestic Helper' },
];

interface PolicyItem {
  proposalNo: string;
  policyNo: string;
  productName: string;
  insuredName: string;
  premium: number;
  currency: string;
  status: string;
  effectiveDate: string;
  expiryDate: string;
}

export default function Policies() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('TR01');
  const [items, setItems] = useState<PolicyItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    const ctrl = new AbortController();
    DashboardService.listByProduct(activeTab, ctrl.signal)
      .then((res: any) => { setItems(res?.items || []); setLoading(false); })
      .catch(e => { if (e?.name !== 'AbortError') setLoading(false); });
    return () => ctrl.abort();
  }, [activeTab]);

  const filtered = items.filter(item =>
    !search ||
    item.policyNo.toLowerCase().includes(search.toLowerCase()) ||
    item.insuredName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-row overflow-hidden font-sans bg-gray-50">
      <div className={`${sidebarOpen ? 'w-56' : 'w-[72px]'} h-full shrink-0 bg-[#005eb8] flex flex-col transition-all duration-200`}>
        <div className="flex items-center justify-between px-4 py-4 border-b border-blue-500">
          {sidebarOpen && <div className="text-white font-bold text-lg">UOI</div>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white p-1 rounded hover:bg-blue-600">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav className="flex-1 flex flex-col gap-1 py-4">
          {NAV_ITEMS.map(item => (
            <button key={item.path} onClick={() => navigate(item.path)} className="flex items-center gap-3 px-4 py-3 text-white hover:bg-blue-600 transition-colors">
              <item.icon size={20} className="shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
        <button onClick={() => navigate('/')} className="flex items-center gap-3 px-4 py-4 text-white hover:bg-blue-600 border-t border-blue-500">
          <LogOut size={20} className="shrink-0" />
          {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>

      <div className="flex-1 h-full overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="p-1 rounded hover:bg-gray-100"><ChevronLeft size={20} className="text-gray-600" /></button>
          <p className="text-xl font-bold text-gray-900">My Policies</p>
        </div>
        <div className="p-6 flex flex-col gap-4">
          {/* Tabs */}
          <div className="flex gap-2 flex-wrap">
            {PRODUCT_TABS.map(tab => (
              <button key={tab.code} onClick={() => setActiveTab(tab.code)} className={`px-4 py-2 rounded-full text-sm font-medium ${activeTab === tab.code ? 'bg-blue-700 text-white' : 'bg-white text-gray-600 border border-gray-300'}`}>{tab.label}</button>
            ))}
          </div>
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by policy no. or insured name..." value={search} onChange={e => setSearch(e.target.value)} className="w-full h-10 pl-9 pr-4 border border-gray-300 rounded-lg text-sm outline-none bg-white" />
          </div>
          {/* Table */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Policy No.</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Insured Name</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Premium</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Effective</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Expiry</th>
                    <th className="text-left px-4 py-3 text-gray-500 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-800 font-medium">{item.policyNo}</td>
                      <td className="px-4 py-3 text-gray-700">{item.insuredName}</td>
                      <td className="px-4 py-3 text-gray-700">{item.currency} {item.premium.toFixed(2)}</td>
                      <td className="px-4 py-3 text-gray-500">{item.effectiveDate}</td>
                      <td className="px-4 py-3 text-gray-500">{item.expiryDate}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          item.status === 'Active' ? 'bg-green-100 text-green-700' :
                          item.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>{item.status}</span>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={6} className="text-center py-10 text-gray-400">No policies found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
