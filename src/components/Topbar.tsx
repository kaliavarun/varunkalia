import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_DATA } from '../data/profile';
import { ScrollProgressBar } from './ScrollMotion';

export interface NavItem {
  id: string;
  code: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', code: '00', label: 'Overview' },
  { id: 'work', code: '01', label: 'Work' },
  { id: 'projects', code: '02', label: 'Projects' },
  { id: 'skills', code: '03', label: 'Skills & Stack' },
];

interface TopbarProps {
  activeSection: string;
}

export function Topbar({ activeSection }: TopbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-topbar border-b border-edge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Minimal Brand Mark */}
        <a
          href="#overview"
          className="flex items-center gap-2.5 text-ink no-underline"
          onClick={() => setMobileOpen(false)}
        >
          <span className="brand-icon">{HERO_DATA.brand}</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-[12.5px] tracking-tight text-ink">
              SYSTEMS // PORTFOLIO
            </span>
            <span className="badge badge-info hidden sm:inline-flex">CKAD</span>
          </div>
        </a>

        {/* Desktop Section Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Portfolio sections">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-btn ${isActive ? 'active' : ''}`}
              >
                <span className="font-mono text-[10.5px] opacity-70">{item.code}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Drawer Button */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Reversible Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-edge bg-topbar px-4 py-3">
          <nav className="flex flex-col gap-1" aria-label="Mobile portfolio sections">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="font-mono text-[11px] opacity-75">{item.code}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
