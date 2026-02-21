
import { UserCircle, LogOut } from 'lucide-react';

export const Navbar = ({ activeView, onChangeView, userName, onLogout }) => {
  return (
    <nav className="bg-white border-b border-slate-100 px-8 h-24 flex items-center justify-between shrink-0 sticky top-0 z-40 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity" onClick={() => onChangeView('dashboard')}>
          
          {/* New Gradient Logo SVG */}
          <svg width="52" height="52" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
            <defs>
              <linearGradient id="walletGradient" x1="4" y1="58" x2="60" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF3B7E" /> {/* Hot Pink */}
                <stop offset="55%" stopColor="#FF8E3C" /> {/* Orange */}
                <stop offset="100%" stopColor="#FFD600" /> {/* Yellow */}
              </linearGradient>
            </defs>
            
            {/* Card sticking out (Green) */}
            <path d="M14 24 L18 12 C18.5 10.5 20 9.5 22 9.5 H48 C50 9.5 51.5 11 51 13 L48 24 Z" fill="#2ECC71"/>
            {/* Coin symbol on card */}
            <path d="M32 14 C32 14 34 14 34 16 C34 18 32 18 32 18" stroke="#FFEB3B" strokeWidth="2.5" strokeLinecap="round" />

            {/* Wallet Body (Gradient) */}
            <rect x="6" y="22" width="52" height="34" rx="9" fill="url(#walletGradient)" />
            
            {/* Clasp/Button (White) */}
            <circle cx="46" cy="39" r="3.5" fill="white" opacity="0.95" />
          </svg>
          
          {/* Text with Blue-Teal Gradient */}
          <span className="text-4xl font-bold bg-gradient-to-r from-[#0EA5E9] to-[#2DD4BF] bg-clip-text text-transparent tracking-tight pb-1 hidden sm:block" style={{ fontFamily: '"Inter", sans-serif' }}>
            Spendify
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 pt-2 ml-8">
          <button 
            onClick={() => onChangeView('dashboard')}
            className={`text-sm font-medium transition-colors ${
              activeView === 'dashboard' ? 'text-[#0EA5E9]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => onChangeView('expenses')}
            className={`text-sm font-medium transition-colors ${
              activeView === 'expenses' ? 'text-[#0EA5E9]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Expenses
          </button>
          <button 
            onClick={() => onChangeView('categories')}
            className={`text-sm font-medium transition-colors ${
              activeView === 'categories' ? 'text-[#0EA5E9]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Categories
          </button>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-50 rounded-full flex items-center justify-center text-[#0EA5E9]">
            <UserCircle className="w-6 h-6" />
          </div>
          <span className="font-semibold text-slate-800 hidden sm:block">{userName}</span>
        </div>

        <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 px-3 py-2 rounded-xl transition-all group"
          title="Sign Out"
        >
          <LogOut className="w-5 h-5 group-hover:stroke-rose-500" />
          <span className="text-sm font-medium hidden md:block group-hover:text-rose-500">Sign Out</span>
        </button>
      </div>
    </nav>
  );
};
