import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MimesiLogo } from './MimesiLogo';

interface HeaderProps {
  onOpenDemo: () => void;
}

const NAV_LINKS = [
  { href: '#percorso', label: 'Configuratore' },
  { href: '#anteprima', label: 'Anteprima report' },
  { href: '#app-rassegna', label: 'App Mimesi' },
  { href: '#tecnologia', label: 'Tecnologia' },
  { href: '#testimonianze', label: 'Testimonianze' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenDemo }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DFE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[70px] flex items-center justify-between gap-8">
        {/* Zone 1: Official Mimesi brand mark */}
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B7894] rounded"
          aria-label="Mimesi Home"
        >
          <MimesiLogo />
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#374151]"
          aria-label="Navigazione principale"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B7894] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#14DCA4] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B7894] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action in Mimesi Mint */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDemo}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13.5px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B7894]"
          >
            Parla con un consulente
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-[#DFE4EA] text-[#1F2429] hover:bg-[#F2F4F6] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#DFE4EA] px-5 py-4 space-y-3">
          <nav className="flex flex-col space-y-2" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-[15px] font-medium text-[#1F2429] hover:text-[#0B7894] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDemo();
            }}
            className="w-full py-3 px-5 text-[14px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors cursor-pointer"
          >
            Parla con un consulente
          </button>
        </div>
      )}
    </header>
  );
};
