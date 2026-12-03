import { ArrowUp } from 'lucide-react';
import { HERO_DATA } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-edge bg-topbar mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="brand-icon">{HERO_DATA.brand}</span>
          <div>
            <div className="text-[13px] font-semibold text-ink">
              Distributed Systems, Java &amp; Cloud-Native Engineering
            </div>
            <div className="font-mono text-[11px] text-ink-muted">
              15+ YRS PRODUCTION · SPRING · KAFKA · KUBERNETES (CKAD) · REACT
            </div>
          </div>
        </div>

        <a href="#overview" className="btn btn-sm" aria-label="Scroll back to top">
          <ArrowUp size={12} />
          <span>Back to Top</span>
        </a>
      </div>
    </footer>
  );
}
