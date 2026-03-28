import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err?.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  // Quick demo login (if you still want the demo buttons)
  const handleQuickLogin = (role: string) => {
    // You can pre‑fill credentials based on role if needed
    // For now, just call the real login with the correct credentials
    if (role === 'admin') {
      setEmail('fms-admin@edaratgroup.com');
      setPassword('admin123');
    } else if (role === 'manager') {
      setEmail('fms-hr@edaratgroup.com');
      setPassword('manager123');
    } else if (role === 'employee') {
      setEmail('fms-em001@edaratgroup.com');
      setPassword('employee123');
    }
    // Optionally auto‑submit after a short delay
    setTimeout(() => handleSubmit(new Event('submit') as any), 100);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: 'url(/bg_login_dms.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <img
            src="/logo_app_login.png"
            alt="Edarat DMS"
            className="h-20 w-auto object-contain mx-auto"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </div>

        <div className="p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl">
          {error && (
            <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white/75 dark:bg-gray-700/75 focus:bg-white dark:focus:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="Email"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white/75 dark:bg-gray-700/75 focus:bg-white dark:focus:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                ) : (
                  <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                )}
              </button>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isLoading}
                className="w-56 py-3.5 px-6 bg-gray-800 hover:bg-gray-900 disabled:bg-gray-400 text-white font-semibold rounded-lg text-sm transition-colors duration-200 disabled:cursor-not-allowed flex items-center justify-center space-x-3 shadow-sm"
              >
                <span>{isLoading ? 'Signing in...' : 'Sign In'}</span>
              </button>
            </div>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">or try demo accounts</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center mb-4">
              Quick Demo Access
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleQuickLogin('admin')}
                className="py-3 px-4 text-center rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-sm text-gray-700 dark:text-gray-300 font-medium transition-all duration-200"
              >
                Admin
              </button>
              <button
                onClick={() => handleQuickLogin('manager')}
                className="py-3 px-4 text-center rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-sm text-gray-700 dark:text-gray-300 font-medium transition-all duration-200"
              >
                Manager
              </button>
              <button
                onClick={() => handleQuickLogin('employee')}
                className="py-3 px-4 text-center rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-sm text-gray-700 dark:text-gray-300 font-medium transition-all duration-200"
              >
                Employee
              </button>
            </div>
          </div>
        </div>

        <div className="mt-2 text-center text-xs text-white/80 space-y-1 drop-shadow">
          <div>© 2025 Edarat Group. All rights reserved.</div>
          <div>Edarat DMS Version 1.0</div>
        </div>
      </div>
    </div>
  );
}