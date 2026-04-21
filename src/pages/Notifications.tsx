import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Home, FileText, Users, LogOut, Menu, X, ChevronLeft } from 'lucide-react';

const NOTIFICATIONS = [
  { id: '1', title: 'Policy Renewal Reminder', body: 'Your Travel Insurance policy TR01-POL-005001 is due for renewal on 14 Jan 2027.', date: '2 Jan 2026', read: false, type: 'reminder' },
  { id: '2', title: 'Payment Confirmed', body: 'Your premium payment of SGD 480.50 for policy HM01-POL-005002 has been received.', date: '28 Dec 2025', read: false, type: 'payment' },
  { id: '3', title: 'New Policy Issued', body: 'Your Motor Insurance policy MO01-POL-005003 has been successfully issued.', date: '20 Dec 2025', read: true, type: 'policy' },
  { id: '4', title: 'Claim Update', body: 'Your claim for policy TR01-POL-005001 has been approved. Payout will be processed within 5 business days.', date: '15 Dec 2025', read: true, type: 'claim' },
  { id: '5', title: 'Document Ready', body: 'Your policy document for DH01-POL-005004 is now available for download.', date: '10 Dec 2025', read: true, type: 'document' },
];

const NAV_ITEMS = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Policies', icon: FileText, path: '/policies' },
  { label: 'Notifications', icon: Bell, path: '/open-notification' },
  { label: 'Partnership', icon: Users, path: '/partnership' },
];

export default function Notifications() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications;

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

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
          <p className="text-xl font-bold text-gray-900">Notifications</p>
          <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{notifications.filter(n => !n.read).length} new</span>
        </div>
        <div className="p-6 flex flex-col gap-4">
          <div className="flex gap-2">
            <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-full text-sm font-medium ${filter === 'all' ? 'bg-blue-700 text-white' : 'bg-white text-gray-600 border border-gray-300'}`}>All</button>
            <button onClick={() => setFilter('unread')} className={`px-4 py-2 rounded-full text-sm font-medium ${filter === 'unread' ? 'bg-blue-700 text-white' : 'bg-white text-gray-600 border border-gray-300'}`}>Unread</button>
          </div>
          <div className="flex flex-col gap-3">
            {filtered.map(n => (
              <div key={n.id} onClick={() => markRead(n.id)} className={`bg-white rounded-xl shadow-sm p-5 flex flex-col gap-2 cursor-pointer hover:shadow-md transition-shadow border-l-4 ${n.read ? 'border-gray-200' : 'border-blue-600'}`}>
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-semibold ${n.read ? 'text-gray-700' : 'text-gray-900'}`}>{n.title}</p>
                  {!n.read && <span className="w-2 h-2 bg-blue-600 rounded-full" />}
                </div>
                <p className="text-sm text-gray-600">{n.body}</p>
                <p className="text-xs text-gray-400">{n.date}</p>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-sm">No notifications to show.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
