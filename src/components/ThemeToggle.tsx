import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
}

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  return (
    <div className="theme-toggle" role="group" aria-label="Color theme selector">
      <button
        type="button"
        onClick={() => onChange('light')}
        className={`theme-toggle-btn ${theme === 'light' ? 'active' : ''}`}
        aria-pressed={theme === 'light'}
      >
        <Sun size={13} strokeWidth={2} />
        <span>Light</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('dark')}
        className={`theme-toggle-btn ${theme === 'dark' ? 'active' : ''}`}
        aria-pressed={theme === 'dark'}
      >
        <Moon size={13} strokeWidth={2} />
        <span>Dark</span>
      </button>
    </div>
  );
}
