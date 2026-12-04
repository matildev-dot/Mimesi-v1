import React from 'react';
import { ArrowLeft, ArrowRight, Check, Lock } from 'lucide-react';
import {
  DeliveryOptionId,
  InsightGoalOptionId,
  LeadInfo,
  QUIZ_STEPS,
  QuizAnswers,
  ScopeOptionId,
  SourcesOptionId,
  getOptionLabel,
} from '../data/mimesiData';

interface QuizAndLeadSectionProps {
  activeStep: 1 | 2 | 3 | 4;
  setActiveStep: React.Dispatch<React.SetStateAction<1 | 2 | 3 | 4>>;
  answers: QuizAnswers;
  onSelectAnswer: (
    key: keyof QuizAnswers,
    value: ScopeOptionId | SourcesOptionId | InsightGoalOptionId | DeliveryOptionId
  ) => void;
  leadInfo: LeadInfo | null;
  onOpenUnlockModal: () => void;
  onScrollToPreview: () => void;
}

export const QuizAndLeadSection: React.FC<QuizAndLeadSectionProps> = ({
  activeStep,
  setActiveStep,
  answers,
  onSelectAnswer,
  leadInfo,
  onOpenUnlockModal,
  onScrollToPreview,
}) => {
  const currentQuizStep = QUIZ_STEPS[activeStep - 1];
  const progressPercentage = activeStep * 25;

  const selectedScopeLabel = getOptionLabel('scope', answers.scope);
  const selectedSourcesLabel = getOptionLabel('sources', answers.sources);
  const selectedInsightLabel = getOptionLabel('insightGoal', answers.insightGoal);
  const selectedDeliveryLabel = getOptionLabel('delivery', answers.delivery);

  const isQuizComplete = Boolean(
    answers.scope && answers.sources && answers.insightGoal && answers.delivery
  );

  const canNavigateToStep = (step: 1 | 2 | 3 | 4) => {
    if (step === 1) return true;
    if (step === 2) return Boolean(answers.scope) || activeStep >= 2;
    if (step === 3)
      return (Boolean(answers.scope) && Boolean(answers.sources)) || activeStep >= 3;
    if (step === 4) {
      return (
        (Boolean(answers.scope) &&
          Boolean(answers.sources) &&
          Boolean(answers.insightGoal)) ||
        activeStep === 4
      );
    }
    return false;
  };

  return (
    <section
      id="percorso"
      className="bg-[#F2F4F6] border-b border-[#DFE4EA] py-14 lg:py-18 scroll-mt-[70px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Intro */}
        <div className="max-w-[700px] mb-8">
          <p className="text-[13px] font-semibold text-[#0B7894] mb-2">
            Configuratore in 4 passaggi
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] leading-[1.15] text-[#1F2429] text-balance">
            Struttura la tua rassegna stampa in 4 passaggi
          </h2>
          <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#56606B]">
            Ogni risposta aggiorna in tempo reale l’anteprima dimostrativa del report qui sotto.
          </p>
        </div>

        {/* Interactive Container */}
        <div className="bg-white border border-[#DFE4EA] rounded-lg p-6 sm:p-8 shadow-[0_8px_28px_-12px_rgba(11,120,148,0.08)]">
          {/* Stepper Header + Progress Bar */}
          <div className="mb-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3.5">
              <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                {QUIZ_STEPS.map((item) => {
                  const isActive = activeStep === item.stepNumber;
                  const isCompleted = answers[item.key] !== null;
                  const unlocked = canNavigateToStep(item.stepNumber);

                  return (
                    <button
                      key={item.stepNumber}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => unlocked && setActiveStep(item.stepNumber)}
                      className={`text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 py-1 ${
                        isActive
                          ? 'text-[#0B7894]'
                          : isCompleted
                          ? 'text-[#1F2429] hover:text-[#0B7894] cursor-pointer'
                          : unlocked
                          ? 'text-[#56606B] hover:text-[#1F2429] cursor-pointer'
                          : 'text-[#98A2B3] cursor-not-allowed'
                      }`}
                    >
                      {isCompleted && !isActive && (
                        <Check className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                      )}
                      <span>{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-[13px] font-medium text-[#56606B] font-mono-tabular whitespace-nowrap shrink-0">
                Passaggio {activeStep} / 4 · {progressPercentage}%
              </span>
            </div>

            <div className="w-full h-1.5 bg-[#E6ECF0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#14DCA4] rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            {/* Clean unboxed summary metadata */}
            {(selectedScopeLabel ||
              selectedSourcesLabel ||
              selectedInsightLabel ||
              selectedDeliveryLabel) && (
              <div className="mt-3.5 pt-3 border-t border-[#F0F3F5] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#56606B]">
                <span className="font-semibold text-[#1F2429]">Selezioni:</span>
                {selectedScopeLabel && <span>{selectedScopeLabel}</span>}
                {selectedSourcesLabel && (
                  <>
                    <span aria-hidden="true" className="text-[#C0C6D0]">
                      ·
                    </span>
                    <span>{selectedSourcesLabel}</span>
                  </>
                )}
                {selectedInsightLabel && (
                  <>
                    <span aria-hidden="true" className="text-[#C0C6D0]">
                      ·
                    </span>
                    <span>{selectedInsightLabel}</span>
                  </>
                )}
                {selectedDeliveryLabel && (
                  <>
                    <span aria-hidden="true" className="text-[#C0C6D0]">
                      ·
                    </span>
                    <span>{selectedDeliveryLabel}</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Current Quiz Step (1 to 4) */}
          <div>
            <div className="mb-5">
              <span className="text-[13px] font-bold text-[#0B7894] font-mono-tabular">
                Domanda {currentQuizStep.stepNumber} di 4
              </span>
              <h3 className="mt-1 font-display text-[22px] sm:text-[26px] font-bold text-[#1F2429] tracking-[-0.015em]">
                {currentQuizStep.stepNumber}. {currentQuizStep.question}
              </h3>
              <p className="mt-1 text-[14.5px] text-[#56606B]">{currentQuizStep.helper}</p>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
              role="radiogroup"
              aria-label={currentQuizStep.question}
            >
              {currentQuizStep.options.map((opt) => {
                const currentValue = answers[currentQuizStep.key];
                const isSelected = currentValue === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectAnswer(currentQuizStep.key, opt.id)}
                    className={`text-left p-4.5 rounded border transition-all duration-150 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B7894] ${
                      isSelected
                        ? 'bg-[#EDF7F9] border-[#0B7894]'
                        : 'bg-white border-[#DFE4EA] hover:border-[#0B7894]/50 hover:bg-[#F8FAFB]'
                    }`}
                  >
                    <div>
                      <div className="text-[15.5px] font-semibold text-[#1F2429]">
                        {opt.label}
                      </div>
                      <p className="mt-1 text-[13.5px] leading-[1.5] text-[#56606B]">
                        {opt.detail}
                      </p>
                    </div>
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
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

            {/* Navigation Footer */}
            <div className="mt-7 pt-5 border-t border-[#DFE4EA] flex flex-wrap items-center justify-between gap-4">
              <div>
                {activeStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveStep((activeStep - 1) as 1 | 2 | 3)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-semibold text-[#2C343C] hover:text-[#1F2429] border border-[#CFD6DF] rounded hover:bg-[#F2F4F6] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Indietro</span>
                  </button>
                ) : (
                  <span className="text-[13px] text-[#56606B]">
                    Seleziona una risposta per passare al punto successivo.
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {activeStep < 4 && answers[currentQuizStep.key] && (
                  <button
                    type="button"
                    onClick={() => setActiveStep((activeStep + 1) as 2 | 3 | 4)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors cursor-pointer"
                  >
                    <span>Prosegui</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}

                {activeStep === 4 && (isQuizComplete || answers.delivery) && (
                  <>
                    <button
                      type="button"
                      onClick={onScrollToPreview}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-[#1F2429] bg-[#F2F4F6] hover:bg-[#E6ECF0] border border-[#CFD6DF] rounded transition-colors cursor-pointer"
                    >
                      <span>Vedi l’anteprima parziale</span>
                    </button>
                    <button
                      type="button"
                      onClick={leadInfo ? onScrollToPreview : onOpenUnlockModal}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-bold text-[#072D32] bg-[#14DCA4] hover:bg-[#0EC592] rounded transition-colors cursor-pointer"
                    >
                      {!leadInfo && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>
                        {leadInfo ? 'Vai al report sbloccato' : 'Sblocca il tuo estratto'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
