import React, { useState } from 'react';
import {
  Bell,
  Bookmark,
  Newspaper,
  Search,
  Settings,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { MimesiLogo } from './MimesiLogo';

type MobileTab = 'rassegna' | 'mediahub' | 'cerca' | 'preferenze';

const APP_FEATURES = [
  {
    title: 'Personalizzazione',
    detail: 'adatta sezioni e priorità di lettura al tuo team.',
  },
  {
    title: 'Notifiche push',
    detail: 'avvisi immediati alla pubblicazione della rassegna o di uscite chiave.',
  },
  {
    title: 'Lettura offline',
    detail: 'consulta i contenuti salvati anche in mobilità senza connessione.',
  },
  {
    title: 'Fonti multimediali',
    detail: 'stampa, web, social, clip audio radio e video TV in un’unica app.',
  },
];

export const AppShowcaseSection: React.FC = () => {
  const [mobileTab, setMobileTab] = useState<MobileTab>('rassegna');

  return (
    <section
      id="app-rassegna"
      className="bg-[#F2F4F6] border-b border-[#DFE4EA] py-14 lg:py-18 scroll-mt-[70px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Concise Copy + 4 Bullet Points */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold text-[#0B7894] mb-2">
              Mimesi Mobile · iOS &amp; Android
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.15] text-[#1F2429]">
              App rassegna stampa
            </h2>
            <p className="mt-2 font-display text-[18px] sm:text-[20px] font-bold text-[#2C343C] leading-[1.3]">
              Le informazioni che ti servono, sempre con te
            </p>

            <p className="mt-4 text-[15.5px] leading-[1.6] text-[#56606B]">
              Con <strong className="font-semibold text-[#1F2429]">Mimesi App</strong> consulti e
              gestisci la tua rassegna stampa da smartphone iOS e Android, per lavorare in modo
              rapido anche fuori ufficio.
            </p>

            <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#2C343C]">
              {APP_FEATURES.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5 leading-[1.5]">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0B7894] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#1F2429]">{item.title}:</strong>{' '}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Phone Screen */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-[#066B91] via-[#0A86AB] to-[#12A3C4] p-6 sm:p-8 min-h-[380px] flex flex-col sm:flex-row items-center justify-center gap-6 shadow-[0_16px_40px_-14px_rgba(6,85,110,0.28)]">
              {/* Interactive Smartphone Frame */}
              <div className="relative z-10 w-[232px] bg-[#14171A] rounded-[28px] p-2.5 shadow-[0_22px_45px_rgba(4,32,44,0.5)] border border-white/15 shrink-0">
                <div className="mx-auto w-14 h-3 bg-[#090B0D] rounded-full mb-2 flex items-center justify-center">
                  <span className="w-5 h-1 bg-[#23282E] rounded-full" />
                </div>

                <div className="bg-[#1C2126] text-white rounded-[18px] overflow-hidden border border-white/10">
                  <div className="px-3.5 pt-2.5 pb-2 border-b border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono-tabular text-[#14DCA4]">
                        02/12/2026
                      </div>
                      <div className="text-[11.5px] font-semibold text-white">
                        Rassegna quotidiana
                      </div>
                    </div>
                    <span className="text-[11px] font-bold tracking-tight text-white">
                      m<span className="text-[#14DCA4]">i</span>mes
                      <span className="text-[#14DCA4]">i</span>
                    </span>
                  </div>

                  <div className="p-3 min-h-[200px] flex flex-col justify-between">
                    {mobileTab === 'rassegna' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[10px] text-[#98A2B3]">
                          <span>14 articoli selezionati</span>
                          <span className="text-[#14DCA4]">Offline pronto</span>
                        </div>
                        <div className="bg-[#252B32] rounded-lg p-2.5 border border-white/10">
                          <div className="text-[10px] text-[#14DCA4] font-semibold">
                            Il Sole 24 Ore · Pag. 18
                          </div>
                          <div className="mt-1 text-[11.5px] font-bold leading-[1.3] text-white">
                            Le imprese italiane puntano su monitoraggio e media intelligence
                          </div>
                        </div>
                        <div className="bg-[#252B32]/70 rounded-lg p-2.5 border border-white/5">
                          <div className="text-[10px] text-[#98A2B3]">
                            ANSA Economia · 08:15
                          </div>
                          <div className="mt-0.5 text-[11px] font-semibold text-white/95 leading-[1.3]">
                            Nuovi standard editoriali per la comunicazione corporate
                          </div>
                        </div>
                      </div>
                    )}

                    {mobileTab === 'mediahub' && (
                      <div className="space-y-2">
                        <div className="text-[10px] text-[#98A2B3]">
                          Fonti multimediali integrate
                        </div>
                        <div className="bg-[#252B32] rounded-lg p-2.5 border border-white/10">
                          <div className="text-[10px] text-[#14DCA4] font-semibold">
                            Radio 24 · Clip Audio
                          </div>
                          <div className="mt-1 text-[11.5px] font-bold text-white">
                            Focus Economia — Intervento integrale (04:18)
                          </div>
                        </div>
                        <div className="bg-[#252B32] rounded-lg p-2.5 border border-white/10">
                          <div className="text-[10px] text-[#14DCA4] font-semibold">
                            Sky TG24 · Clip Video
                          </div>
                          <div className="mt-1 text-[11.5px] font-bold text-white">
                            Speciale mercato e innovazione d’impresa
                          </div>
                        </div>
                      </div>
                    )}

                    {mobileTab === 'cerca' && (
                      <div className="space-y-2.5">
                        <div className="bg-[#252B32] border border-white/15 rounded px-2.5 py-1.5 text-[11px] text-[#D0D5DD] flex items-center gap-2">
                          <Search className="w-3 h-3 text-[#14DCA4]" aria-hidden="true" />
                          <span>Cerca per testata o keyword</span>
                        </div>
                        <div className="text-[10px] text-[#98A2B3] space-y-1.5 pt-1">
                          <div className="text-white/90 font-medium">Ricerche salvate</div>
                          <div className="py-1 border-b border-white/10">
                            Brand &amp; Reputazione
                          </div>
                          <div className="py-1 border-b border-white/10">
                            Competitor Tier 1
                          </div>
                        </div>
                      </div>
                    )}

                    {mobileTab === 'preferenze' && (
                      <div className="space-y-2 text-[11px]">
                        <div className="text-[10px] text-[#98A2B3]">
                          Impostazioni rapide
                        </div>
                        <div className="bg-[#252B32] rounded p-2.5 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5">
                            <Bell className="w-3.5 h-3.5 text-[#14DCA4]" aria-hidden="true" />
                            <span>Notifiche push Tier 1</span>
                          </span>
                          <span className="text-[10px] font-semibold text-[#14DCA4]">Attive</span>
                        </div>
                        <div className="bg-[#252B32] rounded p-2.5 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5">
                            <WifiOff className="w-3.5 h-3.5 text-[#14DCA4]" aria-hidden="true" />
                            <span>Sync offline</span>
                          </span>
                          <span className="text-[10px] font-semibold text-[#14DCA4]">07:00</span>
                        </div>
                      </div>
                    )}

                    <div className="mt-3 pt-2 border-t border-white/10 grid grid-cols-4 gap-1 text-center">
                      {(
                        [
                          { id: 'rassegna', label: 'Rassegna', icon: Newspaper },
                          { id: 'mediahub', label: 'MediaHub', icon: Bookmark },
                          { id: 'cerca', label: 'Cerca', icon: Search },
                          { id: 'preferenze', label: 'Opzioni', icon: Settings },
                        ] as const
                      ).map((tab) => {
                        const Icon = tab.icon;
                        const active = mobileTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setMobileTab(tab.id)}
                            className={`flex flex-col items-center gap-0.5 py-1 rounded text-[9.5px] transition-colors cursor-pointer ${
                              active
                                ? 'text-[#14DCA4] font-semibold'
                                : 'text-[#98A2B3] hover:text-white'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* White Circular Brand Callout */}
              <div className="relative z-10 w-[190px] h-[190px] rounded-full bg-white shadow-xl flex flex-col items-center justify-center p-5 text-center shrink-0">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B7894] mb-1">
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>iOS &amp; Android</span>
                </span>
                <div className="font-display text-[20px] font-bold leading-[1.05] text-[#0B7894] tracking-tight mb-2">
                  MIMESI
                  <br />
                  APP
                </div>
                <MimesiLogo size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
