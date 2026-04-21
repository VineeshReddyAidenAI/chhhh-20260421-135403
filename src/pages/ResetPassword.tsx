import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleReset = () => setSent(true);

  return (
    <div className="min-h-screen w-full flex flex-col font-sans">
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-blue-50 to-purple-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow p-8 flex flex-col gap-8">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-12 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">UOI</div>
            <p className="text-2xl font-bold text-gray-900 text-center">Reset Password</p>
            {!sent && <p className="text-base text-gray-700 text-center">Enter your email address and we'll send you a link to reset your password.</p>}
          </div>
          {sent ? (
            <div className="flex flex-col gap-4 items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-2xl">✓</span>
              </div>
              <p className="text-base text-gray-700 text-center">A reset link has been sent to <strong>{email}</strong>. Please check your inbox.</p>
              <button onClick={() => navigate('/')} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Back to Login</button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-800">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none" />
              </div>
              <button onClick={handleReset} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Send Reset Link</button>
              <button onClick={() => navigate('/')} className="w-full py-3 border border-gray-300 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-50">Back to Login</button>
            </div>
          )}
        </div>
      </div>
      <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
        <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
        <p className="text-sm text-white">All Rights Reserved.</p>
      </footer>
    </div>
  );
}
