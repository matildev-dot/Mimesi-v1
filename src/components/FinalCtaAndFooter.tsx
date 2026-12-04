import React from 'react';
import { MimesiLogo } from './MimesiLogo';

interface FinalCtaAndFooterProps {
  onOpenConsultant: () => void;
  onOpenPrivacy: () => void;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onOpenConsultant,
  onOpenPrivacy,
}) => {
  return (
    <footer className="bg-white border-t border-[#DFE4EA] py-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <MimesiLogo size="sm" />
          <p className="text-[13px] text-[#56606B]">
            © 2026 MIMESI P.IVA 02161300344 · Gruppo DBInformation · Milano (Assago), Parma,
            Forlì
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#0B7894] font-medium">
          <a href="#percorso" className="hover:text-[#06556E] transition-colors">
            Configuratore
          </a>
          <a href="#anteprima" className="hover:text-[#06556E] transition-colors">
            Anteprima report
          </a>
          <button
            type="button"
            onClick={onOpenConsultant}
            className="hover:text-[#06556E] transition-colors cursor-pointer"
          >
            Parla con un consulente
          </button>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-[#06556E] transition-colors cursor-pointer"
          >
            Privacy Policy | Cookie Policy
          </button>
        </div>
      </div>
    </footer>
  );
};
