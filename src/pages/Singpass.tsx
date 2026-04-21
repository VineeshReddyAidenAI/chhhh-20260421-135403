import { useNavigate } from 'react-router-dom';

export default function Singpass() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col font-sans">
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-red-50 to-pink-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow p-8 flex flex-col gap-8 items-center">
          <div className="w-24 h-12 bg-[#e30613] rounded flex items-center justify-center text-white font-bold text-lg">Singpass</div>
          <p className="text-2xl font-bold text-gray-900 text-center">Login with Singpass</p>
          <p className="text-base text-gray-700 text-center">You will be redirected to Singpass to authenticate securely.</p>
          <button onClick={() => navigate('/dashboard')} className="w-full py-3 bg-[#e30613] rounded-lg text-base font-medium text-white hover:opacity-90">Continue with Singpass</button>
          <button onClick={() => navigate('/')} className="w-full py-3 border border-gray-300 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-50">Back to Login</button>
        </div>
      </div>
      <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
        <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
        <p className="text-sm text-white">All Rights Reserved.</p>
      </footer>
    </div>
  );
}
