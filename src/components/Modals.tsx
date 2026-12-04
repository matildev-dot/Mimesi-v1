import React, { useEffect, useState } from 'react';
import { ArrowRight, Lock, X } from 'lucide-react';
import {
  LeadInfo,
  QuizAnswers,
  ROLE_OPTIONS,
  getOptionLabel,
} from '../data/mimesiData';

interface UnlockReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  answers: QuizAnswers;
  initialLead: LeadInfo | null;
  onUnlockReport: (lead: LeadInfo) => void;
  onOpenPrivacy: () => void;
}

export const UnlockReportModal: React.FC<UnlockReportModalProps> = ({
  isOpen,
  onClose,
  answers,
  initialLead,
  onUnlockReport,
  onOpenPrivacy,
}) => {
  const [formState, setFormState] = useState<LeadInfo>(
    initialLead ?? {
      firstName: '',
      lastName: '',
      email: '',
      company: '',
      role: 'Responsabile Comunicazione',
      privacyAccepted: false,
    }
  );
  const [errors, setErrors] = useState<Partial<Record<keyof LeadInfo, string>>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const scopeLabel = getOptionLabel('scope', answers.scope) ?? 'Brand e reputazione';
  const sourcesLabel = getOptionLabel('sources', answers.sources) ?? 'Copertura integrata 360°';
  const insightLabel =
    getOptionLabel('insightGoal', answers.insightGoal) ?? 'Selezione notizie rilevanti';
  const deliveryLabel =
    getOptionLabel('delivery', answers.delivery) ?? 'Soluzione mista (Report + Alert + App)';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof LeadInfo, string>> = {};

    if (!formState.firstName.trim()) {
      newErrors.firstName = 'Inserisci il tuo nome.';
    }
    if (!formState.lastName.trim()) {
      newErrors.lastName = 'Inserisci il tuo cognome.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formState.email.trim()) {
      newErrors.email = 'Inserisci un indirizzo email aziendale.';
    } else if (!emailRegex.test(formState.email.trim())) {
      newErrors.email = 'Verifica il formato dell’indirizzo email.';
    }
    if (!formState.company.trim()) {
      newErrors.company = 'Inserisci il nome dell’azienda o ente.';
    }
    if (!formState.role.trim()) {
      newErrors.role = 'Seleziona il tuo ruolo.';
    }
    if (!formState.privacyAccepted) {
      newErrors.privacyAccepted = 'Conferma la presa visione dell’informativa privacy.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onUnlockReport({
      ...formState,
      firstName: formState.firstName.trim(),
      lastName: formState.lastName.trim(),
      email: formState.email.trim(),
      company: formState.company.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#063A4B]/65 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#DFE4EA] rounded-lg max-w-[580px] w-full p-6 sm:p-8 shadow-xl relative my-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded border border-[#DFE4EA] text-[#56606B] hover:text-[#1F2429] hover:bg-[#F2F4F6] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Chiudi modulo"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-10">
          <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B7894] mb-1.5">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Accesso all’estratto completo</span>
          </div>
          <h3
            id="unlock-modal-title"
            className="font-display text-[22px] sm:text-[26px] font-bold text-[#1F2429] tracking-[-0.015em]"
          >
            Sblocca il tuo estratto
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#56606B]">
            Lascia i tuoi dati aziendali per rimuovere la sfocatura e consultare il report
            dimostrativo personalizzato sulle tue risposte.
          </p>
        </div>

        {/* Summary of the 4 quiz answers */}
        <div className="mt-4 p-3.5 bg-[#EDF7F9] border border-[#CBE8EF] rounded text-[12.5px] text-[#2C343C]">
          <div className="font-semibold text-[#06556E] mb-1">
            Configurazione selezionata (4 passaggi):
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[#56606B]">
            <span>{scopeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{sourcesLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{insightLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{deliveryLabel}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="unlock-firstName"
                className="block text-[13px] font-semibold text-[#2C343C] mb-1"
              >
                Nome *
              </label>
              <input
                id="unlock-firstName"
                type="text"
                autoComplete="given-name"
                value={formState.firstName}
                onChange={(e) => setFormState((s) => ({ ...s, firstName: e.target.value }))}
                placeholder="Es. Laura"
                className={`w-full px-3.5 py-2.5 text-[14.5px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                  errors.firstName ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                }`}
              />
              {errors.firstName && (
                <p className="mt-1 text-[12px] text-[#DC2626]">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="unlock-lastName"
                className="block text-[13px] font-semibold text-[#2C343C] mb-1"
              >
                Cognome *
              </label>
              <input
                id="unlock-lastName"
                type="text"
                autoComplete="family-name"
                value={formState.lastName}
                onChange={(e) => setFormState((s) => ({ ...s, lastName: e.target.value }))}
                placeholder="Es. Bianchi"
                className={`w-full px-3.5 py-2.5 text-[14.5px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                  errors.lastName ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                }`}
              />
              {errors.lastName && (
                <p className="mt-1 text-[12px] text-[#DC2626]">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="unlock-email"
                className="block text-[13px] font-semibold text-[#2C343C] mb-1"
              >
                Email aziendale *
              </label>
              <input
                id="unlock-email"
                type="email"
                autoComplete="email"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                placeholder="nome@azienda.it"
                className={`w-full px-3.5 py-2.5 text-[14.5px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                  errors.email ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                }`}
              />
              {errors.email && <p className="mt-1 text-[12px] text-[#DC2626]">{errors.email}</p>}
            </div>

            <div>
              <label
                htmlFor="unlock-company"
                className="block text-[13px] font-semibold text-[#2C343C] mb-1"
              >
                Azienda *
              </label>
              <input
                id="unlock-company"
                type="text"
                autoComplete="organization"
                value={formState.company}
                onChange={(e) => setFormState((s) => ({ ...s, company: e.target.value }))}
                placeholder="Nome azienda o ente"
                className={`w-full px-3.5 py-2.5 text-[14.5px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                  errors.company ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                }`}
              />
              {errors.company && (
                <p className="mt-1 text-[12px] text-[#DC2626]">{errors.company}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="unlock-role"
              className="block text-[13px] font-semibold text-[#2C343C] mb-1"
            >
              Ruolo *
            </label>
            <select
              id="unlock-role"
              value={formState.role}
              onChange={(e) => setFormState((s) => ({ ...s, role: e.target.value }))}
              className="w-full px-3.5 py-2.5 text-[14.5px] rounded border border-[#CFD6DF] bg-white text-[#1F2429] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894]"
            >
              {ROLE_OPTIONS.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formState.privacyAccepted}
                onChange={(e) =>
                  setFormState((s) => ({
                    ...s,
                    privacyAccepted: e.target.checked,
                  }))
                }
                className="mt-1 w-4 h-4 rounded border-[#CFD6DF] text-[#0B7894] focus:ring-[#0B7894] accent-[#0B7894] cursor-pointer"
              />
              <span className="text-[12.5px] leading-[1.5] text-[#56606B]">
                Ho letto e accettato l’
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="underline text-[#0B7894] hover:text-[#06556E] font-medium cursor-pointer"
                >
                  informativa sulla privacy
                </button>{' '}
                e acconsento al trattamento dei dati per visualizzare l’estratto completo e ricevere
                eventuale supporto da Mimesi.
              </span>
            </label>
            {errors.privacyAccepted && (
              <p className="mt-1 text-[12px] text-[#DC2626]">{errors.privacyAccepted}</p>
            )}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-[14px] font-semibold text-[#56606B] hover:text-[#1F2429] cursor-pointer"
            >
              Annulla
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14.5px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors cursor-pointer"
            >
              <span>Visualizza il report completo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#063A4B]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#DFE4EA] rounded-lg max-w-[540px] w-full p-6 sm:p-8 shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded border border-[#DFE4EA] text-[#56606B] hover:text-[#1F2429] hover:bg-[#F2F4F6] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Chiudi informativa"
        >
          <X className="w-4 h-4" />
        </button>

        <h3
          id="privacy-modal-title"
          className="font-display text-[20px] font-bold text-[#1F2429]"
        >
          Informativa sul trattamento dei dati personali
        </h3>
        <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#56606B]">
          <p>
            Ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR), i dati aziendali e di
            contatto forniti tramite il presente percorso interattivo sono trattati da{' '}
            <strong className="text-[#1F2429]">Mimesi S.r.l.</strong> esclusivamente per:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>generare l’anteprima dimostrativa della rassegna stampa configurata;</li>
            <li>rispondere a eventuali richieste di consulenza o approfondimento commerciale B2B.</li>
          </ul>
          <p>
            I dati non sono ceduti a terzi per finalità promozionali esterne e possono essere
            aggiornati o cancellati in qualsiasi momento scrivendo al titolare del trattamento.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0B7894] hover:bg-[#06556E] rounded transition-colors cursor-pointer"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
};
