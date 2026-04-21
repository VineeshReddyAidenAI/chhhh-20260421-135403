import { useNavigate } from 'react-router-dom';
import { Bell, Home, FileText, Users, LogOut, Menu, X, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Policies', icon: FileText, path: '/policies' },
  { label: 'Notifications', icon: Bell, path: '/open-notification' },
  { label: 'Partnership', icon: Users, path: '/partnership' },
];

const PARTNERS = [
  { name: 'UOB Bank', category: 'Banking', description: 'Exclusive insurance bundles for UOB credit card holders.', logo: '🏦' },
  { name: 'SingHealth', category: 'Healthcare', description: 'Integrated health coverage with SingHealth network hospitals.', logo: '🏥' },
  { name: 'ComfortDelGro', category: 'Transport', description: 'Motor insurance discounts for ComfortDelGro drivers.', logo: '🚗' },
  { name: 'PropertyGuru', category: 'Real Estate', description: 'Home insurance packages for PropertyGuru listings.', logo: '🏠' },
  { name: 'Grab', category: 'Technology', description: 'Travel and personal accident coverage for Grab users.', logo: '📱' },
  { name: 'NTUC FairPrice', category: 'Retail', description: 'Domestic helper insurance for FairPrice Linkpoints members.', logo: '🛒' },
];

export default function PartnershipMain() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4">
          <p className="text-xl font-bold text-gray-900">Partnership</p>
          <p className="text-sm text-gray-500">Explore our partner network and exclusive offers.</p>
        </div>
        <div className="p-6 flex flex-col gap-6">
          {/* Hero */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white flex flex-col gap-3">
            <p className="text-2xl font-bold">Partner with UOI</p>
            <p className="text-base opacity-90">Join our growing network of partners and offer your customers comprehensive insurance solutions.</p>
            <button className="mt-2 self-start px-5 py-2.5 bg-white text-blue-700 rounded-lg text-sm font-semibold hover:opacity-90 flex items-center gap-2">
              Become a Partner <ExternalLink size={14} />
            </button>
          </div>

          {/* Partners grid */}
          <div>
            <p className="text-lg font-semibold text-gray-900 mb-4">Our Partners</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PARTNERS.map(partner => (
                <div key={partner.name} className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">{partner.logo}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{partner.name}</p>
                      <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">{partner.category}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{partner.description}</p>
                  <button className="self-start text-sm text-blue-600 hover:underline flex items-center gap-1">Learn more <ExternalLink size={12} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
