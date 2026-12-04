import React, { useState } from 'react';
import { ShieldCheck, Users } from 'lucide-react';
import { TESTIMONIALS, TRUST_METRICS } from '../data/mimesiData';

export const TrustAndProofSection: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <>
      {/* Tecnologia e autorevolezza */}
      <section
        id="tecnologia"
        className="bg-white border-b border-[#DFE4EA] py-14 lg:py-18 scroll-mt-[70px]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-[680px] mb-10">
            <p className="text-[13px] font-semibold text-[#0B7894] mb-2">
              Tecnologia e autorevolezza
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.15] text-[#1F2429] text-balance">
              Tecnologia proprietaria e consulenza editoriale dal 2001
            </h2>
          </div>

          {/* 4-Column Institutional Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DFE4EA] rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-[#DFE4EA] bg-[#F2F4F6] mb-12">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="p-6">
                <div className="font-display text-[28px] sm:text-[32px] font-bold text-[#0B7894] tabular-nums tracking-[-0.02em]">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-[15px] font-semibold text-[#1F2429]">
                  {metric.label}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#56606B]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 2-Column Editorial Feature + Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-lg overflow-hidden border border-[#DFE4EA] bg-[#F2F4F6]">
                {!imageError ? (
                  <img
                    src="/src/assets/images/mimesi_editorial_team_1796290365919.jpg"
                    alt="Analisti editoriali Mimesi al lavoro su rassegna stampa e report di media intelligence"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2F4F6] to-[#E6ECF0]">
                    <Users className="w-10 h-10 text-[#0B7894] mb-3" aria-hidden="true" />
                    <p className="font-display text-[16px] font-bold text-[#1F2429]">
                      Team Editoriale Mimesi
                    </p>
                    <p className="text-[13.5px] text-[#56606B] mt-1">
                      Consulenti dedicati per selezione, analisi e media intelligence
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <h3 className="font-display text-[22px] sm:text-[26px] font-bold text-[#1F2429] tracking-[-0.015em] leading-[1.25]">
                Un consulente dedicato affianca la piattaforma ogni giorno
              </h3>
              <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#56606B]">
                Mimesi unisce un processo produttivo automatizzato alla supervisione continua di
                analisti specializzati che calibrano parole chiave, fonti e priorità editoriali per
                oltre 1.600 clienti attivi.
              </p>

              <div className="mt-6 pt-5 border-t border-[#DFE4EA] grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#0B7894] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[14px] font-semibold text-[#1F2429]">
                      Conformità Repertorio Promopress
                    </div>
                    <p className="text-[13px] text-[#56606B] mt-0.5 leading-[1.5]">
                      Pieno rispetto dei diritti editoriali FIEG per la diffusione interna.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users
                    className="w-5 h-5 text-[#0B7894] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[14px] font-semibold text-[#1F2429]">
                      Presidio omnicanale 7/7
                    </div>
                    <p className="text-[13px] text-[#56606B] mt-0.5 leading-[1.5]">
                      Stampa, web, social, agenzie e broadcast radio/TV su misura.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonianze */}
      <section
        id="testimonianze"
        className="bg-[#F2F4F6] border-b border-[#DFE4EA] py-14 lg:py-16 scroll-mt-[70px]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <p className="text-[13px] font-semibold text-[#0B7894] mb-1.5">
              Testimonianze
            </p>
            <h2 className="font-display text-[26px] sm:text-[32px] font-bold text-[#1F2429] tracking-[-0.02em]">
              Ecco cosa dicono di noi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="bg-white border border-[#DFE4EA] rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <p className="text-[15px] leading-[1.65] text-[#2C343C]">
                  “{item.quote}”
                </p>
                <footer className="mt-5 pt-4 border-t border-[#DFE4EA]">
                  <div className="text-[14.5px] font-bold text-[#1F2429]">
                    {item.author}
                  </div>
                  <div className="text-[13px] text-[#0B7894] font-medium">
                    {item.role} · {item.company}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
