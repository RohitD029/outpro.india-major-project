import { useTheme } from '../../context/ThemeContext';
import { HiSun, HiMoon } from 'react-icons/hi';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div className="theme-toggle__track">
        <div className={`theme-toggle__thumb ${theme === 'light' ? 'theme-toggle__thumb--light' : ''}`}>
          {theme === 'dark' ? <HiMoon size={14} /> : <HiSun size={14} />}
        </div>
        <span className="theme-toggle__icon theme-toggle__icon--sun"><HiSun size={12} /></span>
        <span className="theme-toggle__icon theme-toggle__icon--moon"><HiMoon size={12} /></span>
      </div>
    </button>
  );
}
