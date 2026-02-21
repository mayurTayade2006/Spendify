import { useState } from 'react';
import { ArrowRight, User, Mail, Lock } from 'lucide-react';
import { api } from '../services/api';

export const Auth = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isLogin) {
        // Login Logic
        const data = await api.login(email, password);
        onLoginSuccess(data.user.name, data.token);
      } else {
        // Register Logic
        const data = await api.register(name, email, password);
        onLoginSuccess(data.user.name, data.token);
      }
    } catch (err) {
      console.error(err);
      // Provide a helpful message if connection fails (common in local dev without backend running)
      if (err.message === 'Failed to fetch') {
         setError('Cannot connect to server. Ensure backend is running on port 5000.');
      } else {
         setError(err.message || 'Authentication failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 border border-slate-100">
        <div className="text-center mb-10 flex flex-col items-center">
          
          {/* Logo Container */}
          <div className="mb-6 scale-110 transform">
             <div className="flex items-center gap-3 justify-center">
                <svg width="52" height="52" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                  <defs>
                    <linearGradient id="walletGradientAuth" x1="4" y1="58" x2="60" y2="22" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FF3B7E" /> {/* Hot Pink */}
                      <stop offset="55%" stopColor="#FF8E3C" /> {/* Orange */}
                      <stop offset="100%" stopColor="#FFD600" /> {/* Yellow */}
                    </linearGradient>
                  </defs>
                  <path d="M14 24 L18 12 C18.5 10.5 20 9.5 22 9.5 H48 C50 9.5 51.5 11 51 13 L48 24 Z" fill="#2ECC71"/>
                  <path d="M32 14 C32 14 34 14 34 16 C34 18 32 18 32 18" stroke="#FFEB3B" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="6" y="22" width="52" height="34" rx="9" fill="url(#walletGradientAuth)" />
                  <circle cx="46" cy="39" r="3.5" fill="white" opacity="0.95" />
                </svg>
                <span className="text-4xl font-bold bg-gradient-to-r from-[#0EA5E9] to-[#2DD4BF] bg-clip-text text-transparent tracking-tight pb-1">
                  Spendify
                </span>
             </div>
          </div>

          <h2 className="text-3xl font-bold text-slate-800">
            {isLogin ? 'Welcome Back' : 'Get Started'}
          </h2>
          <p className="text-slate-500 mt-3 text-base">
            {isLogin 
              ? 'Enter your details to access your wallet.' 
              : 'Create an account to track your expenses.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Error Message */}
          {error && (
            <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm text-center border border-rose-100">
              {error}
            </div>
          )}

          {/* Name Field - Only for Sign Up */}
          {!isLogin && (
            <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="text-sm font-medium text-slate-700 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all bg-slate-50 focus:bg-white"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all bg-slate-50 focus:bg-white"
                required
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 transition-all bg-slate-50 focus:bg-white"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-[#FF3B7E] to-[#FF8E3C] hover:from-[#E63571] hover:to-[#E57F36] text-white font-bold py-4 rounded-xl transition-all mt-6 flex items-center justify-center gap-2 shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isLoading ? (
              'Processing...'
            ) : (
              <>
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setName('');
                setEmail('');
                setPassword('');
                setError('');
              }}
              className="font-bold bg-gradient-to-r from-[#0EA5E9] to-[#2DD4BF] bg-clip-text text-transparent hover:opacity-80 transition-opacity ml-1"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
        
        {isLogin && (
          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
             <p className="text-xs text-slate-400">
              Guest Mode: Use <b>guest@example.com</b> / <b>password</b> if configured in DB.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
