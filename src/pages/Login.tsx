import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, X } from 'lucide-react';

type LoginStep = 'landing' | 'nric-login' | 'new-device';

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState<LoginStep>('landing');
  const [nric, setNric] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');

  const handleVerify = () => navigate('/dashboard');
  const handleLogin = () => navigate('/dashboard');

  if (step === 'new-device') {
    return (
      <div className="min-h-screen w-full flex flex-col font-sans">
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-blue-50 to-purple-50">
          <div className="w-full max-w-md bg-white rounded-2xl shadow p-8 flex flex-col gap-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-24 h-12 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">UOI</div>
              <p className="text-2xl font-bold text-gray-900 text-center">Logging in on a new device?</p>
              <p className="text-base text-gray-700 text-center">We've sent a one-time password (OTP) to<br />ch****@gmail.com</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-800">Enter Code</label>
                <input type="text" value={otp} onChange={e => setOtp(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none" />
              </div>
              <p className="text-sm text-gray-500">Didn't receive a code? <span className="text-blue-600 cursor-pointer">Resend</span></p>
            </div>
            <button onClick={handleVerify} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Verify</button>
          </div>
          <div className="w-full max-w-md mt-6 flex flex-col gap-3">
            <p className="text-sm text-gray-500 text-center">Don't have an account? <span className="text-blue-700 cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span></p>
            <p className="text-sm text-gray-500 text-center">If you're experiencing login issues, please contact us at <span className="text-blue-700">help@uoi.com.sg</span></p>
          </div>
        </div>
        <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
          <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
          <p className="text-sm text-white">All Rights Reserved.</p>
        </footer>
      </div>
    );
  }

  if (step === 'nric-login') {
    return (
      <div className="min-h-screen w-full flex flex-col font-sans">
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-blue-50 to-purple-50">
          <div className="w-full max-w-md bg-white rounded-2xl shadow p-8 flex flex-col gap-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-24 h-12 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">UOI</div>
              <p className="text-2xl font-bold text-gray-900 text-center">Welcome to UOI Customer Portal</p>
              <p className="text-base text-gray-700 text-center">Manage all your policies in one portal.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-800">NRIC/FIN</label>
                <input type="text" value={nric} onChange={e => setNric(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-800">Password</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full h-12 px-4 border border-gray-900 rounded-lg text-base outline-none pr-12" />
                  <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <p className="text-sm text-blue-700 cursor-pointer" onClick={() => navigate('/reset-password')}>Forgot password?</p>
            </div>
            <button onClick={handleLogin} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Login</button>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-sm text-gray-500">Or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <button onClick={() => navigate('/singpass-login')} className="w-full py-3 border border-gray-300 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-50">Login with Singpass</button>
          </div>
          <div className="w-full max-w-md mt-6 flex flex-col gap-3">
            <p className="text-sm text-gray-500 text-center">Don't have an account? <span className="text-blue-700 cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span></p>
          </div>
        </div>
        <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
          <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
          <p className="text-sm text-white">All Rights Reserved.</p>
        </footer>
      </div>
    );
  }

  // Landing
  return (
    <div className="min-h-screen w-full flex flex-col font-sans">
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-blue-50 to-purple-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow p-8 flex flex-col gap-8">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-12 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">UOI</div>
            <p className="text-2xl font-bold text-gray-900 text-center">Welcome to UOI Customer Portal</p>
            <p className="text-base text-gray-700 text-center">Manage all your policies in one portal.</p>
          </div>
          <div className="flex flex-col gap-4">
            <button onClick={() => navigate('/singpass-login')} className="w-full py-3 bg-[#e30613] rounded-lg text-base font-medium text-white hover:opacity-90">Login with Singpass</button>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-sm text-gray-500">Or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <button onClick={() => setStep('nric-login')} className="w-full py-3 bg-blue-700 rounded-lg text-base font-medium text-white hover:opacity-90">Login with NRIC/FIN</button>
          </div>
        </div>
        <div className="w-full max-w-md mt-6 flex flex-col gap-3">
          <p className="text-sm text-gray-500 text-center">Don't have an account? <span className="text-blue-700 cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span></p>
          <p className="text-sm text-gray-500 text-center">If you're experiencing login issues, please contact us at <span className="text-blue-700">help@uoi.com.sg</span></p>
        </div>
      </div>
      <footer className="w-full flex flex-row justify-between items-center py-4 px-6 bg-blue-700">
        <p className="text-sm text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
        <p className="text-sm text-white">All Rights Reserved.</p>
      </footer>
    </div>
  );
}
