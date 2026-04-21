import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import Singpass from './pages/Singpass';
import ResetPassword from './pages/ResetPassword';
import FirstTimeUserNoPolicy from './pages/FirstTimeUserNoPolicy';
import Dashboard from './pages/Dashboard';
import OnboardingWelcomeMessage from './pages/OnboardingWelcomeMessage';
import Notifications from './pages/Notifications';
import Policies from './pages/Policies';
import PartnershipMain from './pages/PartnershipMain';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/singpass-login" element={<Singpass />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/first-time-user-no-policy" element={<FirstTimeUserNoPolicy />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/onboarding-welcome-message" element={<OnboardingWelcomeMessage />} />
        <Route path="/open-notification" element={<Notifications />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/partnership" element={<PartnershipMain />} />
      </Routes>
    </BrowserRouter>
  );
}
