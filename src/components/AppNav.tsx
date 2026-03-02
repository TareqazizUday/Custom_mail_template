import { useNavigate } from 'react-router-dom';
import { Mail, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const navItems = [
  { label: 'Templates', path: '/templates' },
  { label: 'Editor', path: '/editor' },
  { label: 'Code', path: '/code-editor' },
];

export default function AppNav() {
  const navigate = useNavigate();
  const { theme, setTheme, isLuxe } = useTheme();

  return (
    <nav
      className={
        isLuxe
          ? 'fixed top-0 w-full z-50 h-20 flex items-center justify-between px-6 lg:px-12 border-b border-white/5 bg-black/80 backdrop-blur-md'
          : 'fixed top-0 w-full z-50 h-20 flex items-center justify-between px-6 lg:px-12 border-b border-border bg-white/95 backdrop-blur-md shadow-sm'
      }
    >
      <button
        type="button"
        onClick={() => navigate('/')}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div
          className={
            isLuxe
              ? 'w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-900/20'
              : 'w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-md'
          }
        >
          <Mail className={`w-5 h-5 ${isLuxe ? 'text-black' : 'text-primary-foreground'}`} />
        </div>
        <span
          className={
            isLuxe
              ? 'text-xl font-bold text-shine-gold tracking-widest uppercase'
              : 'text-xl font-bold text-foreground tracking-tight'
          }
        >
          {isLuxe ? 'LuxeMail' : 'Custom Email'}
        </span>
      </button>

      <div className="flex items-center gap-6">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => navigate(item.path)}
            className={
              isLuxe
                ? 'text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-300 tracking-wide relative group'
                : 'text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 relative group'
            }
          >
            {item.label}
            <span
              className={`absolute bottom-[-4px] left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                isLuxe ? 'bg-amber-400' : 'bg-primary'
              }`}
            />
          </button>
        ))}

        <button
          type="button"
          onClick={() => setTheme(isLuxe ? 'light' : 'luxe')}
          className={`p-2 rounded-lg transition-colors ${
            isLuxe
              ? 'text-neutral-400 hover:text-amber-400 hover:bg-white/5'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
          title={isLuxe ? 'Switch to Light theme' : 'Switch to Luxe (Dark) theme'}
        >
          {isLuxe ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => navigate('/templates')}
          className={
            isLuxe
              ? 'px-6 py-2 rounded-full text-sm font-semibold text-black bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 transition-all shadow-lg shadow-amber-900/40 hover:shadow-amber-700/40'
              : 'px-6 py-2 rounded-full text-sm font-semibold text-primary-foreground bg-primary hover:opacity-90 transition-opacity shadow-md'
          }
        >
          Launch App
        </button>
      </div>
    </nav>
  );
}
