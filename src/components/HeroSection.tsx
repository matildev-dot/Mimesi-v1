import React from 'react';
import { ArrowRight, BarChart3, Check, Newspaper, Target } from 'lucide-react';
import { QUIZ_STEPS, ScopeOptionId } from '../data/mimesiData';

interface HeroSectionProps {
  selectedScope: ScopeOptionId | null;
  onSelectHeroScope: (scope: ScopeOptionId) => void;
  onStartQuiz: () => void;
  onOpenConsultant: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedScope,
  onSelectHeroScope,
  onStartQuiz,
  onOpenConsultant,
}) => {
  const stepOne = QUIZ_STEPS[0];

  const benefits = [
    {
      icon: Newspaper,
      text: 'Monitora media, web e fonti di settore',
    },
    {
      icon: Target,
      text: 'Ricevi solo le notizie rilevanti per i tuoi obiettivi',
    },
    {
      icon: BarChart3,
      text: 'Trasforma l’informazione in insight per il tuo team',
    },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#06516B] via-[#0A728E] to-[#0D94A2] text-white"
    >
      {/* Subtle architectural grid lines echoing Mimesi's media-intelligence backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-18 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition + CTAs + 3 Benefits */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-[13px] font-semibold text-[#9AF5DB] tracking-[0.02em] mb-4">
                Mimesi — Your Media Intelligence{' '}
                <span className="mx-1.5 text-white/40" aria-hidden="true">
                  ·
                </span>{' '}
                25 anni di esperienza dal 2001
              </p>

              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.08] text-white text-balance max-w-[16ch]">
                Le notizie giuste, per il tuo business.
              </h1>

              <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.6] text-white/90 max-w-[54ch]">
                Rispondi a 4 domande e scopri come potrebbe essere organizzata la tua
                rassegna stampa personalizzata.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[15px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Configura la rassegna</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenConsultant}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-[15px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/40 rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Parla con un consulente
                </button>
              </div>
            </div>

            {/* 3 Concise Benefits */}
            <div className="mt-10 pt-8 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded bg-white/12 border border-white/20 text-[#14DCA4] flex items-center justify-center shrink-0">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <p className="text-[14px] leading-[1.45] font-medium text-white/95">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Step 1 of 4 Quiz Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full bg-white text-[#1F2429] border border-white/20 rounded-lg p-6 sm:p-7 flex flex-col justify-between shadow-[0_20px_48px_-14px_rgba(4,42,56,0.45)]">
              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="text-[13px] font-bold text-[#0B7894] font-mono-tabular">
                    Passaggio 01 / 04
                  </span>
                  <span className="text-[12px] text-[#56606B]">
                    Durata stimata: 30 secondi
                  </span>
                </div>

                {/* Progress Bar (1 of 4 = 25%) */}
                <div
                  className="w-full h-1.5 bg-[#E6ECF0] rounded-full overflow-hidden mb-6"
                  aria-hidden="true"
                >
                  <div className="h-full w-1/4 bg-[#14DCA4] rounded-full" />
                </div>

                <h2 className="font-display text-[22px] font-bold text-[#1F2429] tracking-[-0.015em]">
                  1. {stepOne.question}
                </h2>
                <p className="mt-1.5 text-[14px] text-[#56606B] leading-[1.5]">
                  {stepOne.helper}
                </p>

                {/* Options */}
                <div className="mt-5 space-y-2.5" role="radiogroup" aria-label={stepOne.question}>
                  {stepOne.options.map((opt) => {
                    const isSelected = selectedScope === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onSelectHeroScope(opt.id)}
                        className={`w-full text-left px-4 py-3 rounded border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B7894] ${
                          isSelected
                            ? 'bg-[#EDF7F9] border-[#0B7894] shadow-sm'
                            : 'bg-[#F8FAFB] border-[#DFE4EA] hover:border-[#0B7894]/60 hover:bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-[15px] font-semibold text-[#1F2429]">
                            {opt.label}
                          </div>
                          <div className="text-[12.5px] text-[#56606B] mt-0.5 leading-[1.4]">
                            {opt.detail}
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#14DCA4] border-[#0B7894] text-[#072D32]'
                              : 'border-[#B8C2CC] bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {isSelected && <Check className="w-3 h-3" strokeWidth={2.75} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DFE4EA] flex items-center justify-between text-[13px] text-[#56606B]">
                <span>Seleziona un’opzione per proseguire</span>
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="font-semibold text-[#0B7894] hover:text-[#06556E] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Tutti i 4 passaggi</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
