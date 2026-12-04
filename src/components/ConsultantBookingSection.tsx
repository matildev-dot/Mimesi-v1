import React, { useEffect, useState } from 'react';
import { CalendarClock, CheckCircle2, Mail, PhoneCall } from 'lucide-react';
import { LeadInfo } from '../data/mimesiData';

interface ConsultantBookingSectionProps {
  prefillLead: LeadInfo | null;
  configSummary: string;
  onOpenPrivacy: () => void;
}

const TIME_SLOTS = [
  'Mattina (09:30 – 12:30)',
  'Pomeriggio (14:30 – 17:30)',
  'Appena possibile in giornata',
];

export const ConsultantBookingSection: React.FC<ConsultantBookingSectionProps> = ({
  prefillLead,
  configSummary,
  onOpenPrivacy,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillLead) {
      setFirstName((prev) => prev || prefillLead.firstName);
      setLastName((prev) => prev || prefillLead.lastName);
      setEmail((prev) => prev || prefillLead.email);
      setCompany((prev) => prev || prefillLead.company);
    }
  }, [prefillLead]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!firstName.trim()) nextErrors.firstName = 'Inserisci il tuo nome.';
    if (!lastName.trim()) nextErrors.lastName = 'Inserisci il tuo cognome.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Inserisci un indirizzo email aziendale.';
    } else if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Verifica il formato dell’email.';
    }

    if (!company.trim()) nextErrors.company = 'Inserisci la tua azienda.';

    const cleanedPhone = phone.replace(/[\s\-().]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 6) {
      nextErrors.phone = 'Inserisci un recapito telefonico valido.';
    }

    if (!privacyAccepted) {
      nextErrors.privacyAccepted = 'Conferma la presa visione dell’informativa privacy.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="consulente"
      className="bg-white py-14 lg:py-18 scroll-mt-[70px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Call Info + Context */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[13px] font-semibold text-[#0B7894] mb-2">
                Prenota una call
              </p>
              <h2 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.02em] leading-[1.12] text-[#1F2429]">
                Parla con un consulente
              </h2>
              <p className="mt-2 font-display text-[20px] sm:text-[22px] font-bold text-[#0B7894] leading-[1.3]">
                Prenota una call o chiamaci direttamente
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#56606B]">
                Compila il modulo con i tuoi recapiti: un consulente Mimesi ti contatterà nella
                fascia oraria scelta per analizzare il tuo perimetro fonti, le parole chiave e la
                struttura ideale della rassegna.
              </p>
            </div>

            {/* Direct Phone Call Box */}
            <div className="bg-white border border-[#DFE4EA] rounded-lg p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded bg-[#EDF7F9] border border-[#CBE8EF] text-[#0B7894] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-[#56606B]">
                    Preferisci chiamare direttamente?
                  </div>
                  <a
                    href="tel:+390281830263"
                    className="mt-1 inline-block font-display text-[22px] font-bold text-[#0B7894] hover:text-[#06556E] tabular-nums tracking-[-0.01em] transition-colors"
                  >
                    +39 02 8183 0263
                  </a>
                  <p className="mt-1 text-[13px] text-[#56606B]">
                    Sede commerciale Milano (Assago) · Lun–Ven, 09:00–18:00
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#ECEFF3] flex items-center gap-2.5 text-[13.5px] text-[#56606B]">
                <Mail className="w-4 h-4 text-[#0B7894] shrink-0" aria-hidden="true" />
                <span>In alternativa scrivi a</span>
                <a
                  href="mailto:vendite@mimesi.com"
                  className="font-semibold text-[#0B7894] hover:underline"
                >
                  vendite@mimesi.com
                </a>
              </div>
            </div>

            <div className="bg-[#EDF7F9] border border-[#CBE8EF] rounded-lg px-4 py-3 text-[13px] text-[#56606B]">
              <span className="font-semibold text-[#06556E]">Perimetro configurato:</span>{' '}
              <span className="text-[#1F2429]">{configSummary}</span>
            </div>
          </div>

          {/* Right Column: Call Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DFE4EA] rounded-lg p-6 sm:p-8 shadow-[0_8px_28px_-12px_rgba(11,120,148,0.08)]">
              {submitted ? (
                <div className="py-6">
                  <CheckCircle2
                    className="w-11 h-11 text-[#0D9488] mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[22px] font-bold text-[#1F2429]">
                    Richiesta di call confermata
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#56606B]">
                    Grazie <strong className="text-[#1F2429]">{firstName}</strong>. Un consulente
                    Mimesi ti chiamerà al numero{' '}
                    <strong className="text-[#1F2429] font-mono-tabular">{phone}</strong> nella
                    fascia <strong className="text-[#1F2429]">{timeSlot}</strong> e ti invierà un
                    riepilogo all’indirizzo <strong className="text-[#1F2429]">{email}</strong>.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 text-[14px] font-semibold text-[#0B7894] border border-[#CBE8EF] bg-[#EDF7F9] hover:bg-[#DFF1F5] rounded transition-colors cursor-pointer"
                    >
                      Modifica i dati della richiesta
                    </button>
                    <a
                      href="tel:+390281830263"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" aria-hidden="true" />
                      <span>Chiama ora +39 02 8183 0263</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex items-center gap-2 text-[14px] font-semibold text-[#1F2429] pb-2 border-b border-[#ECEFF3]">
                    <CalendarClock className="w-4 h-4 text-[#0B7894]" aria-hidden="true" />
                    <span>Richiedi di essere richiamato</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="call-firstName"
                        className="block text-[13px] font-semibold text-[#2C343C] mb-1.5"
                      >
                        Nome *
                      </label>
                      <input
                        id="call-firstName"
                        type="text"
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Es. Laura"
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                          errors.firstName ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                        }`}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-[12px] text-[#DC2626]">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="call-lastName"
                        className="block text-[13px] font-semibold text-[#2C343C] mb-1.5"
                      >
                        Cognome *
                      </label>
                      <input
                        id="call-lastName"
                        type="text"
                        autoComplete="family-name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Es. Bianchi"
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                          errors.lastName ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                        }`}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-[12px] text-[#DC2626]">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="call-email"
                        className="block text-[13px] font-semibold text-[#2C343C] mb-1.5"
                      >
                        Email aziendale *
                      </label>
                      <input
                        id="call-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@azienda.it"
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                          errors.email ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-[#DC2626]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="call-company"
                        className="block text-[13px] font-semibold text-[#2C343C] mb-1.5"
                      >
                        Azienda *
                      </label>
                      <input
                        id="call-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nome azienda o ente"
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                          errors.company ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1 text-[12px] text-[#DC2626]">{errors.company}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="call-phone"
                        className="block text-[13px] font-semibold text-[#2C343C] mb-1.5"
                      >
                        Telefono *
                      </label>
                      <input
                        id="call-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+39 340 000 0000"
                        className={`w-full px-3.5 py-2.5 text-[15px] rounded border bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894] ${
                          errors.phone ? 'border-[#DC2626]' : 'border-[#CFD6DF]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[12px] text-[#DC2626]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="call-slot"
                        className="block text-[13px] font-semibold text-[#2C343C] mb-1.5"
                      >
                        Fascia oraria preferita
                      </label>
                      <select
                        id="call-slot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[15px] rounded border border-[#CFD6DF] bg-white text-[#1F2429] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="call-notes"
                      className="block text-[13px] font-semibold text-[#2C343C] mb-1.5"
                    >
                      Richiesta o esigenze specifiche (facoltativo)
                    </label>
                    <textarea
                      id="call-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Es. monitoraggio stampa nazionale/estera, audio-video, competitor o app mobile"
                      className="w-full px-3.5 py-2.5 text-[15px] rounded border border-[#CFD6DF] bg-white text-[#1F2429] placeholder:text-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#0B7894]/25 focus:border-[#0B7894]"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded border-[#CFD6DF] text-[#0B7894] focus:ring-[#0B7894] accent-[#0B7894] cursor-pointer"
                      />
                      <span className="text-[13px] leading-[1.5] text-[#56606B]">
                        Ho letto l’
                        <button
                          type="button"
                          onClick={onOpenPrivacy}
                          className="underline text-[#0B7894] hover:text-[#06556E] font-medium cursor-pointer"
                        >
                          informativa completa
                        </button>{' '}
                        ai sensi dell’art. 13 del Regolamento (UE) 2016/679 e acconsento al
                        ricontatto telefonico o via email da parte di un consulente Mimesi.
                      </span>
                    </label>
                    {errors.privacyAccepted && (
                      <p className="mt-1 text-[12px] text-[#DC2626]">
                        {errors.privacyAccepted}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B7894]"
                    >
                      <span>Prenota una call</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
