import { useNavigate } from 'react-router-dom';

export default function FirstTimeUserNoPolicy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col font-sans bg-gray-50">
      <header className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <div className="w-20 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold">UOI</div>
        <button onClick={() => navigate('/')} className="text-sm text-gray-600 hover:text-gray-900">Logout</button>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow p-10 flex flex-col gap-6 items-center text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 text-4xl">📋</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">No Policies Found</p>
          <p className="text-base text-gray-600">It looks like you don't have any active policies yet. Explore our insurance products to get started.</p>
          <button onClick={() => navigate('/dashboard')} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Explore Products</button>
        </div>
      </div>
      <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
        <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
        <p className="text-sm text-white">All Rights Reserved.</p>
      </footer>
    </div>
  );
}
