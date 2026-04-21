import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function CreateAccount() {
  const navigate = useNavigate();
  const [nric, setNric] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleCreate = () => navigate('/dashboard');

  return (
    <div className="min-h-screen w-full flex flex-col font-sans">
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-blue-50 to-purple-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow p-8 flex flex-col gap-6">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-12 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">UOI</div>
            <p className="text-2xl font-bold text-gray-900 text-center">Create Account</p>
            <p className="text-base text-gray-700 text-center">Join the UOI Customer Portal today.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-800">NRIC/FIN</label>
              <input type="text" value={nric} onChange={e => setNric(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-800">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-800">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none pr-12" />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-800">Confirm Password</label>
              <div className="relative">
                <input type={showConfirm ? 'text' : 'password'} value={confirm} onChange={e => setConfirm(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none pr-12" />
                <button onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">{showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
            </div>
          </div>
          <button onClick={handleCreate} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Create Account</button>
          <p className="text-sm text-gray-500 text-center">Already have an account? <span className="text-blue-700 cursor-pointer underline" onClick={() => navigate('/')}>Login</span></p>
        </div>
      </div>
      <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
        <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
        <p className="text-sm text-white">All Rights Reserved.</p>
      </footer>
    </div>
  );
}
