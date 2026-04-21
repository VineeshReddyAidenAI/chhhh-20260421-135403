import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Home, FileText, Users, LogOut, Menu, X, ChevronRight, Plane, Car, Shield, Heart } from 'lucide-react';
import { DashboardService, type DashboardModel } from '../services/dashboardService';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Policies', icon: FileText, path: '/policies' },
  { label: 'Notifications', icon: Bell, path: '/open-notification' },
  { label: 'Partnership', icon: Users, path: '/partnership' },
];

const PRODUCT_ICONS: Record<string, React.ElementType> = {
  TR01: Plane,
  HM01: Home,
  MO01: Car,
  DH01: Heart,
};

const PRODUCT_COLORS: Record<string, string> = {
  TR01: 'bg-blue-100 text-blue-600',
  HM01: 'bg-green-100 text-green-600',
  MO01: 'bg-orange-100 text-orange-600',
  DH01: 'bg-purple-100 text-purple-600',
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [model, setModel] = useState<DashboardModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    DashboardService.getSummary(ctrl.signal)
      .then(m => { setModel(m); setLoading(false); })
      .catch(e => { if (e?.name !== 'AbortError') { setError(e.message); setLoading(false); } });
    return () => ctrl.abort();
  }, []);

  return (
    <div className="h-screen flex flex-row overflow-hidden font-sans bg-gray-50">
      {/* Sidebar */}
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

      {/* Main */}
      <div className="flex-1 h-full overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-gray-900">
              {model ? `${model.greeting}, ${model.userName}!` : 'Welcome!'}
            </p>
            <p className="text-sm text-gray-500">Here's an overview of your policies.</p>
          </div>
          <button onClick={() => navigate('/open-notification')} className="relative p-2 rounded-full hover:bg-gray-100">
            <Bell size={22} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-6">
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">{error}</div>
          )}
          {model && (
            <>
              {/* Summary cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {model.cards.map(card => {
                  const Icon = PRODUCT_ICONS[card.productCode] || Shield;
                  const colorClass = PRODUCT_COLORS[card.productCode] || 'bg-gray-100 text-gray-600';
                  return (
                    <div key={card.productCode} className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                        <Icon size={20} />
                      </div>
                      <p className="text-sm text-gray-500">{card.productName}</p>
                      <p className="text-2xl font-bold text-gray-900">{card.totalPolicies}</p>
                      <p className="text-xs text-gray-400">Total Policies</p>
                    </div>
                  );
                })}
              </div>

              {/* Recent items per product */}
              {model.cards.map(card => card.recentItems.length > 0 && (
                <div key={card.productCode} className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <p className="text-base font-semibold text-gray-900">{card.productName} — Recent</p>
                    <button onClick={() => navigate('/policies')} className="text-sm text-blue-600 flex items-center gap-1 hover:underline">
                      View all <ChevronRight size={14} />
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {card.recentItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-800">{item.title}</p>
                          <p className="text-xs text-gray-400">{item.id}</p>
                        </div>
                        {item.status && (
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            item.status === 'Active' ? 'bg-green-100 text-green-700' :
                            item.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-600'
                          }`}>{item.status}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
