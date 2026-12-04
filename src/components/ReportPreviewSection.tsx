import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Info,
  Lock,
  Radio,
  Unlock,
} from 'lucide-react';
import {
  LeadInfo,
  QuizAnswers,
  buildPersonalizedReport,
} from '../data/mimesiData';
import { MimesiLogo } from './MimesiLogo';

interface ReportPreviewSectionProps {
  answers: QuizAnswers;
  leadInfo: LeadInfo | null;
  onOpenUnlockModal: () => void;
  onOpenConsultant: () => void;
}

type ReportTab = 'all' | 'overview' | 'alerts' | 'summary';

export const ReportPreviewSection: React.FC<ReportPreviewSectionProps> = ({
  answers,
  leadInfo,
  onOpenUnlockModal,
  onOpenConsultant,
}) => {
  const [activeTab, setActiveTab] = useState<ReportTab>('all');
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number | null>(8);

  const isUnlocked = Boolean(leadInfo);
  const report = useMemo(
    () => buildPersonalizedReport(answers, leadInfo),
    [answers, leadInfo]
  );

  const maxDailyTotal = useMemo(() => {
    return Math.max(
      ...report.dailyTrend.map((d) => d.stampa + d.web + d.broadcast),
      1
    );
  }, [report.dailyTrend]);

  const activeDayPoint =
    hoveredDayIndex !== null ? report.dailyTrend[hoveredDayIndex] : null;

  const handleExportSummary = () => {
    if (!leadInfo) {
      onOpenUnlockModal();
      return;
    }

    const lines = [
      `MIMESI — ESTRATTO DIMOSTRATIVO PERSONALIZZATO (DATI SIMULATI A SCOPO ILLUSTRATIVO)`,
      `Preparato per: ${leadInfo.firstName} ${leadInfo.lastName} (${leadInfo.role})`,
      `Organizzazione: ${leadInfo.company}`,
      `Configurazione: ${report.configSummary}`,
      `Setup consigliato: ${report.recommendedSetup}`,
      ``,
      `INDICATORI DIMOSTRATIVI (${report.periodLabel})`,
      ...report.kpis.map((k) => `- ${k.label}: ${k.value} (${k.subtext})`),
      ``,
      `${report.specializedModule.title.toUpperCase()}`,
      ...report.specializedModule.rows.map(
        (r) => `- ${r.label}: ${r.valueText} (${r.secondaryLabel} · ${r.toneText})`
      ),
      ``,
      `TEMI PRIORITARI`,
      ...report.topThemes.map(
        (t) => `- ${t.topic}: ${t.mentions} uscite (${t.share}, var. ${t.delta})`
      ),
      ``,
      `SINTESI PER IL MANAGEMENT`,
      ...report.executiveSummary.map((p) => `* ${p}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Mimesi_Estratto_${leadInfo.company
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const showOverview = !isUnlocked || activeTab === 'all' || activeTab === 'overview';
  const showAlerts = !isUnlocked || activeTab === 'all' || activeTab === 'alerts';
  const showSummary = !isUnlocked || activeTab === 'all' || activeTab === 'summary';

  return (
    <section
      id="anteprima"
      className="bg-white border-b border-[#DFE4EA] py-14 lg:py-20 scroll-mt-[70px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-semibold text-[#0B7894] mb-2">
              Anteprima del report
            </p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] leading-[1.15] text-[#1F2429] text-balance">
              {isUnlocked
                ? `Estratto sbloccato per ${leadInfo?.company}`
                : 'Anteprima della tua rassegna stampa personalizzata'}
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#56606B] leading-[1.6]">
              {isUnlocked
                ? `Configurazione attiva: ${report.scopeLabel} · ${report.sourcesLabel} · ${report.deliveryLabel}.`
                : 'I contenuti qui sotto si aggiornano in tempo reale in base alle risposte del configuratore. Sblocca il report per consultare l’estratto completo.'}
            </p>
          </div>

          {/* Interactive View Tabs (shown once unlocked) */}
          {isUnlocked && (
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F6] border border-[#DFE4EA] rounded self-start lg:self-auto"
              role="tablist"
              aria-label="Sezioni dell'estratto"
            >
              {(
                [
                  { id: 'all', label: 'Vista completa' },
                  { id: 'overview', label: 'Media & Trend' },
                  { id: 'alerts', label: 'Alert principali' },
                  { id: 'summary', label: 'Sintesi management' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-[13px] font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#0B7894] text-white'
                      : 'text-[#56606B] hover:text-[#1F2429]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Report Document Frame */}
        <div className="bg-white border border-[#DFE4EA] rounded-lg overflow-hidden shadow-[0_14px_38px_-14px_rgba(6,85,110,0.12)]">
          {/* Editorial Report Masthead */}
          <div className="bg-white px-6 sm:px-8 py-5 border-b border-[#DFE4EA]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3.5">
                  <MimesiLogo size="sm" />
                  <span className="text-[#CBD2D9]" aria-hidden="true">
                    /
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#0B7894]">
                    Media Intelligence Report
                  </span>
                </div>
                <div className="text-[13px] text-[#56606B] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span>{report.periodLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Destinatario:{' '}
                    <strong className="font-semibold text-[#1F2429]">
                      {leadInfo
                        ? `${leadInfo.company} (${leadInfo.firstName} ${leadInfo.lastName})`
                        : 'Anteprima parziale'}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isUnlocked ? (
                  <>
                    <button
                      type="button"
                      onClick={handleExportSummary}
                      className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-[#1F2429] bg-[#F2F4F6] hover:bg-[#E6ECF0] border border-[#CFD6DF] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Esporta riepilogo</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenConsultant}
                      className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Parla con un consulente</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenUnlockModal}
                    className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sblocca il tuo estratto</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Active Configuration Bar in Deep Petrol Teal */}
          <div className="bg-[#06556E] text-white px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
            <div>
              <span className="text-white/75">Perimetro configurato:</span>{' '}
              <span className="font-medium text-white">{report.configSummary}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-white/95">
              {isUnlocked ? (
                <>
                  <Unlock className="w-3.5 h-3.5 text-[#14DCA4]" aria-hidden="true" />
                  <span>Estratto completo sbloccato</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-[#14DCA4]" aria-hidden="true" />
                  <span>Anteprima parziale</span>
                </>
              )}
            </div>
          </div>

          {/* VISIBLE PARTIAL PREVIEW: Dynamic Title + Simulated KPI Strip + Dynamic Module Teaser */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Dynamic Report Focus Header tied to quiz answers */}
            <div className="bg-[#EDF7F9] border border-[#CBE8EF] rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-[12px] font-semibold text-[#0B7894] mb-1">
                  Focus selezionato: {report.scopeLabel}
                </div>
                <h3 className="font-display text-[19px] sm:text-[21px] font-bold text-[#1F2429] leading-[1.25]">
                  {report.reportTitle}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#56606B] leading-[1.5]">
                  {report.reportSubtitle}
                </p>
              </div>
              <div className="shrink-0 text-[12px] text-[#06556E] font-medium md:text-right">
                <div>Modalità: {report.deliveryLabel}</div>
                <div className="text-[#56606B] mt-0.5">Obiettivo: {report.insightLabel}</div>
              </div>
            </div>

            {/* Simulated KPI Strip (always visible) */}
            {showOverview && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="font-display text-[17px] font-bold text-[#1F2429]">
                    Indicatori principali dell’estratto
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#56606B]">
                    <Info className="w-3.5 h-3.5 text-[#0B7894]" aria-hidden="true" />
                    <span>Dati simulati a scopo illustrativo (non risultati reali)</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {report.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="bg-[#F8FAFB] border border-[#DFE4EA] rounded p-4"
                    >
                      <div className="text-[12.5px] font-medium text-[#56606B]">
                        {kpi.label}
                      </div>
                      <div className="mt-2 font-display text-[26px] font-bold text-[#0B7894] tabular-nums tracking-[-0.02em]">
                        {kpi.value}
                      </div>
                      <div className="mt-1 text-[12px] text-[#56606B] leading-[1.4]">
                        {kpi.subtext}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Specialized Module Header Preview (visible above the fold of the lock so Competitor / Brand / Settore differentiation is immediately visible) */}
            {showOverview && (
              <div className="pt-2 border-t border-[#ECEFF3]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-[#1F2429]">
                      {report.specializedModule.title}
                    </h3>
                    <p className="text-[13px] text-[#56606B] mt-0.5">
                      {report.specializedModule.subtitle}
                    </p>
                  </div>
                  <span className="text-[12px] text-[#56606B] font-mono-tabular">
                    Esempio dimostrativo
                  </span>
                </div>

                {/* Show first row cleanly when locked, all rows when unlocked */}
                <div className="space-y-3">
                  {(isUnlocked
                    ? report.specializedModule.rows
                    : report.specializedModule.rows.slice(0, 2)
                  ).map((row) => (
                    <div
                      key={row.label}
                      className={`p-3.5 rounded border ${
                        row.highlight
                          ? 'bg-[#EDF7F9] border-[#B8E3ED]'
                          : 'bg-[#F8FAFB] border-[#DFE4EA]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px]">
                        <div>
                          <span className="font-semibold text-[#1F2429]">{row.label}</span>
                          <span className="mx-2 text-[#CBD2D9]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[12.5px] text-[#56606B]">
                            {row.secondaryLabel}
                          </span>
                        </div>
                        <div className="font-mono-tabular text-[13px] font-bold text-[#0B7894] whitespace-nowrap shrink-0">
                          {row.valueText}{' '}
                          <span className="font-normal text-[#56606B]">({row.toneText})</span>
                        </div>
                      </div>
                      <div className="mt-2 w-full h-2 bg-white/80 rounded-full overflow-hidden border border-[#E6ECF0]">
                        <div
                          className={`h-full rounded-full ${
                            row.highlight ? 'bg-[#14DCA4]' : 'bg-[#0B7894]'
                          }`}
                          style={{ width: `${row.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* GATED / BLURRED PORTION OF THE REPORT */}
          <div className="relative border-t border-[#ECEFF3]">
            <div
              className={`p-6 sm:p-8 space-y-10 transition-all duration-300 ${
                !isUnlocked
                  ? 'blur-[7px] opacity-55 select-none pointer-events-none max-h-[380px] overflow-hidden'
                  : ''
              }`}
              aria-hidden={!isUnlocked}
            >
              {/* Fonti Monitorate + Andamento delle Uscite */}
              {showOverview && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Fonti monitorate */}
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-[17px] font-bold text-[#1F2429] mb-1">
                      Fonti monitorate nel perimetro
                    </h3>
                    <p className="text-[13px] text-[#56606B] mb-5">
                      Distribuzione simulata delle uscite per tipologia di canale ({report.sourcesLabel}).
                    </p>

                    <div className="space-y-4">
                      {report.sourceBreakdown.map((item) => (
                        <div key={item.channel}>
                          <div className="flex items-baseline justify-between gap-2 text-[13.5px]">
                            <span className="font-semibold text-[#1F2429]">
                              {item.channel}
                            </span>
                            <span className="font-mono-tabular text-[13px] font-semibold text-[#0B7894] whitespace-nowrap shrink-0">
                              {item.count} ({item.percentage}%)
                            </span>
                          </div>
                          <div className="mt-1.5 w-full h-2 bg-[#ECEFF3] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#0B7894] to-[#14DCA4] rounded-full"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                          <p className="mt-1 text-[12px] text-[#56606B]">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Andamento delle uscite (14 days interactive bar chart) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-display text-[17px] font-bold text-[#1F2429]">
                          Andamento simulato delle uscite
                        </h3>
                        <p className="text-[13px] text-[#56606B]">
                          Volumi giornalieri illustrativi su stampa, web e broadcast.
                        </p>
                      </div>

                      <div className="flex items-center gap-4 text-[12px] text-[#56606B]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#06556E]" />
                          Stampa
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#14DCA4]" />
                          Web
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#94A3B8]" />
                          Radio/TV
                        </span>
                      </div>
                    </div>

                    {/* Chart Surface */}
                    <div className="bg-[#F8FAFB] border border-[#DFE4EA] rounded p-4 sm:p-5">
                      <div className="h-[180px] flex items-end justify-between gap-1.5 sm:gap-2">
                        {report.dailyTrend.map((point, idx) => {
                          const total = point.stampa + point.web + point.broadcast;
                          const heightPct = Math.round((total / maxDailyTotal) * 100);
                          const stampaPct = Math.round((point.stampa / total) * 100);
                          const webPct = Math.round((point.web / total) * 100);
                          const broadcastPct = 100 - stampaPct - webPct;
                          const isFocused = hoveredDayIndex === idx;

                          return (
                            <button
                              key={point.day}
                              type="button"
                              tabIndex={isUnlocked ? 0 : -1}
                              onMouseEnter={() => setHoveredDayIndex(idx)}
                              onFocus={() => setHoveredDayIndex(idx)}
                              onClick={() => setHoveredDayIndex(idx)}
                              className="flex-1 h-full flex flex-col items-center justify-end group cursor-pointer focus:outline-none"
                              aria-label={`${point.day}: ${total} uscite simulate`}
                            >
                              <span
                                className={`text-[11px] font-mono-tabular mb-1 transition-opacity ${
                                  isFocused
                                    ? 'opacity-100 text-[#06556E] font-bold'
                                    : 'opacity-0 group-hover:opacity-100 text-[#56606B]'
                                }`}
                              >
                                {total}
                              </span>
                              <div
                                className={`w-full max-w-[26px] rounded-t-sm overflow-hidden flex flex-col-reverse transition-all duration-150 ${
                                  isFocused
                                    ? 'ring-2 ring-[#0B7894]/45 ring-offset-1'
                                    : 'opacity-85 group-hover:opacity-100'
                                }`}
                                style={{ height: `${Math.max(heightPct, 12)}%` }}
                              >
                                <div
                                  className="w-full bg-[#06556E]"
                                  style={{ height: `${stampaPct}%` }}
                                />
                                <div
                                  className="w-full bg-[#14DCA4]"
                                  style={{ height: `${webPct}%` }}
                                />
                                <div
                                  className="w-full bg-[#94A3B8]"
                                  style={{ height: `${broadcastPct}%` }}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-2 pt-2 border-t border-[#DFE4EA] flex justify-between text-[11px] font-mono-tabular text-[#56606B]">
                        <span>{report.dailyTrend[0].day}</span>
                        <span>{report.dailyTrend[4].day}</span>
                        <span>{report.dailyTrend[8].day}</span>
                        <span>{report.dailyTrend[13].day}</span>
                      </div>

                      {activeDayPoint && (
                        <div className="mt-3 pt-2.5 border-t border-[#DFE4EA] flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                          <div className="font-medium text-[#1F2429]">
                            Dettaglio simulato {activeDayPoint.day}:{' '}
                            <span className="font-mono-tabular">
                              {activeDayPoint.stampa} stampa · {activeDayPoint.web} web ·{' '}
                              {activeDayPoint.broadcast} radio/TV
                            </span>
                          </div>
                          {activeDayPoint.note && (
                            <span className="text-[#0B7894] font-semibold">
                              Evento esempio: {activeDayPoint.note}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Temi Prioritari Table + Alert Principali */}
              {(showOverview || showAlerts) && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#DFE4EA]">
                  {showOverview && (
                    <div className={showAlerts ? 'lg:col-span-5' : 'lg:col-span-12'}>
                      <h3 className="font-display text-[17px] font-bold text-[#1F2429] mb-1">
                        Temi prioritari
                      </h3>
                      <p className="text-[13px] text-[#56606B] mb-4">
                        Argomenti ricorrenti ordinati per incidenza (dati simulati).
                      </p>

                      <div className="border border-[#DFE4EA] rounded overflow-hidden">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-[#F2F4F6] border-b border-[#DFE4EA] text-[12px] font-semibold text-[#56606B]">
                              <th className="py-2.5 px-3.5">Tema</th>
                              <th className="py-2.5 px-3 text-right">Uscite</th>
                              <th className="py-2.5 px-3.5 text-right">Quota</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#DFE4EA] text-[13.5px]">
                            {report.topThemes.map((item) => (
                              <tr key={item.topic} className="bg-white">
                                <td className="py-3 px-3.5 font-medium text-[#1F2429]">
                                  {item.topic}
                                </td>
                                <td className="py-3 px-3 text-right font-mono-tabular text-[#2C343C]">
                                  {item.mentions}
                                </td>
                                <td className="py-3 px-3.5 text-right font-mono-tabular whitespace-nowrap">
                                  <span className="font-semibold text-[#1F2429]">
                                    {item.share}
                                  </span>
                                  <span
                                    className={`ml-1.5 text-[11.5px] ${
                                      item.delta.startsWith('+')
                                        ? 'text-[#0D9488]'
                                        : 'text-[#B91C1C]'
                                    }`}
                                  >
                                    {item.delta}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {showAlerts && (
                    <div className={showOverview ? 'lg:col-span-7' : 'lg:col-span-12'}>
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-display text-[17px] font-bold text-[#1F2429]">
                          Alert principali e selezione rassegna
                        </h3>
                        <span className="text-[12px] font-medium text-[#56606B]">
                          Esempi illustrativi
                        </span>
                      </div>
                      <p className="text-[13px] text-[#56606B] mb-4">
                        Uscite simulate selezionate in base al perimetro scelto.
                      </p>

                      <div className="space-y-3">
                        {report.alerts.map((clip) => (
                          <article
                            key={clip.id}
                            className="border border-[#DFE4EA] rounded p-4 bg-white"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#56606B]">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="font-bold text-[#1F2429]">{clip.source}</span>
                                <span aria-hidden="true">·</span>
                                <span>{clip.channel}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono-tabular">{clip.time}</span>
                              </div>

                              <div className="flex items-center gap-2.5 text-[12px] font-semibold">
                                <span
                                  className={
                                    clip.priority === 'Alta priorità'
                                      ? 'text-[#0B7894]'
                                      : 'text-[#2C343C]'
                                  }
                                >
                                  {clip.priority}
                                </span>
                                <span aria-hidden="true" className="text-[#CBD2D9]">
                                  /
                                </span>
                                <span
                                  className={
                                    clip.sentiment === 'Positivo'
                                      ? 'text-[#0D9488]'
                                      : clip.sentiment === 'Attenzione'
                                      ? 'text-[#B45309]'
                                      : 'text-[#56606B]'
                                  }
                                >
                                  Sentiment: {clip.sentiment}
                                </span>
                              </div>
                            </div>

                            <h4 className="mt-2 font-display text-[15.5px] font-bold text-[#1F2429] leading-[1.35]">
                              {clip.headline}
                            </h4>
                            <p className="mt-1.5 text-[13.5px] text-[#56606B] leading-[1.55]">
                              {clip.excerpt}
                            </p>

                            <div className="mt-2.5 pt-2.5 border-t border-[#ECEFF3] flex items-center justify-between text-[12px] text-[#56606B]">
                              <span className="inline-flex items-center gap-1.5">
                                {clip.channel.includes('Audio') ? (
                                  <Radio className="w-3.5 h-3.5 text-[#0B7894]" aria-hidden="true" />
                                ) : null}
                                <span>Formato conforme Repertorio Promopress</span>
                              </span>
                              <span className="font-mono-tabular font-medium text-[#1F2429]">
                                AVE simulato: {clip.ave}
                              </span>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sintesi per il Management */}
              {showSummary && (
                <div className="pt-6 border-t border-[#DFE4EA]">
                  <div className="bg-[#EDF7F9] border border-[#CBE8EF] rounded-lg p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-display text-[18px] font-bold text-[#1F2429]">
                          Sintesi per il management
                        </h3>
                        <p className="text-[13px] text-[#56606B]">
                          Executive brief illustrativo per Direzione e Ufficio Stampa
                        </p>
                      </div>
                      <span className="text-[12.5px] font-semibold text-[#06556E] font-mono-tabular">
                        Consegna: {report.deliveryLabel}
                      </span>
                    </div>

                    <div className="space-y-3 text-[14.5px] leading-[1.65] text-[#2C343C]">
                      {report.executiveSummary.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                      <div className="pt-3 mt-4 border-t border-[#CBE8EF] flex flex-wrap items-center justify-between gap-3 text-[13px]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#06556E]">
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                          <span>Architettura consigliata: {report.recommendedSetup}</span>
                        </span>
                        <button
                          type="button"
                          onClick={onOpenConsultant}
                          className="font-semibold text-[#0B7894] hover:text-[#06556E] cursor-pointer"
                        >
                          Richiedi configurazione reale →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Locked Overlay Gate: "Scopri il report completo" + "Sblocca il tuo estratto" */}
            {!isUnlocked && (
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/80 to-white/95 flex items-center justify-center p-6">
                <div className="bg-white border border-[#DFE4EA] rounded-lg p-6 sm:p-8 max-w-[480px] w-full text-center shadow-[0_18px_42px_-12px_rgba(6,85,110,0.22)]">
                  <div className="mx-auto w-11 h-11 rounded-full bg-[#EDF7F9] border border-[#CBE8EF] text-[#0B7894] flex items-center justify-center mb-4">
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1F2429] tracking-[-0.015em]">
                    Scopri il report completo
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#56606B]">
                    Lascia i tuoi dati per visualizzare la ripartizione per fonti, l’andamento
                    temporale, gli alert principali e la sintesi per il management.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenUnlockModal}
                    className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[15px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B7894]"
                  >
                    <span>Sblocca il tuo estratto</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
