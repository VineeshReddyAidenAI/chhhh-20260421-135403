import { useNavigate } from 'react-router-dom';

export default function OnboardingWelcomeMessage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col font-sans bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow p-10 flex flex-col gap-6 items-center text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-4xl">🎉</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">Welcome to UOI!</p>
          <p className="text-base text-gray-600">Your account has been successfully created. You can now manage all your insurance policies in one convenient place.</p>
          <div className="w-full flex flex-col gap-3">
            <button onClick={() => navigate('/dashboard')} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Go to Dashboard</button>
            <button onClick={() => navigate('/policies')} className="w-full py-3 border border-blue-700 rounded-lg text-base font-medium text-blue-700 hover:bg-blue-50">View My Policies</button>
          </div>
        </div>
      </div>
      <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
        <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
        <p className="text-sm text-white">All Rights Reserved.</p>
      </footer>
    </div>
  );
}
