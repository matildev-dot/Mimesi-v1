import { useMemo, useState } from 'react';
import { AppShowcaseSection } from './components/AppShowcaseSection';
import { ConsultantBookingSection } from './components/ConsultantBookingSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PrivacyModal, UnlockReportModal } from './components/Modals';
import { QuizAndLeadSection } from './components/QuizAndLeadSection';
import { ReportPreviewSection } from './components/ReportPreviewSection';
import { TrustAndProofSection } from './components/TrustAndProofSection';
import {
  DeliveryOptionId,
  InsightGoalOptionId,
  LeadInfo,
  QuizAnswers,
  ScopeOptionId,
  SourcesOptionId,
  buildPersonalizedReport,
} from './data/mimesiData';

function scrollToElement(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [answers, setAnswers] = useState<QuizAnswers>({
    scope: null,
    sources: null,
    insightGoal: null,
    delivery: null,
  });
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [leadInfo, setLeadInfo] = useState<LeadInfo | null>(null);
  const [isUnlockModalOpen, setIsUnlockModalOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const reportSummary = useMemo(
    () => buildPersonalizedReport(answers, leadInfo).configSummary,
    [answers, leadInfo]
  );

  const handleSelectHeroScope = (scope: ScopeOptionId) => {
    setAnswers((prev) => ({ ...prev, scope }));
    setActiveStep(2);
    scrollToElement('percorso');
  };

  const handleSelectAnswer = (
    key: keyof QuizAnswers,
    value: ScopeOptionId | SourcesOptionId | InsightGoalOptionId | DeliveryOptionId
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (key === 'scope') {
      setActiveStep(2);
    } else if (key === 'sources') {
      setActiveStep(3);
    } else if (key === 'insightGoal') {
      setActiveStep(4);
    } else if (key === 'delivery') {
      setTimeout(() => {
        scrollToElement('anteprima');
      }, 150);
    }
  };

  const handleUnlockReport = (lead: LeadInfo) => {
    setLeadInfo(lead);
    setIsUnlockModalOpen(false);
    setTimeout(() => {
      scrollToElement('anteprima');
    }, 100);
  };

  const handleGoToConsultantSection = () => {
    scrollToElement('consulente');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2429]">
      <Header onOpenDemo={handleGoToConsultantSection} />

      <main className="flex-1">
        <HeroSection
          selectedScope={answers.scope}
          onSelectHeroScope={handleSelectHeroScope}
          onStartQuiz={() => scrollToElement('percorso')}
          onOpenConsultant={handleGoToConsultantSection}
        />

        <QuizAndLeadSection
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          answers={answers}
          onSelectAnswer={handleSelectAnswer}
          leadInfo={leadInfo}
          onOpenUnlockModal={() => setIsUnlockModalOpen(true)}
          onScrollToPreview={() => scrollToElement('anteprima')}
        />

        <ReportPreviewSection
          answers={answers}
          leadInfo={leadInfo}
          onOpenUnlockModal={() => setIsUnlockModalOpen(true)}
          onOpenConsultant={handleGoToConsultantSection}
        />

        <AppShowcaseSection />

        <TrustAndProofSection />

        <ConsultantBookingSection
          prefillLead={leadInfo}
          configSummary={reportSummary}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
        />
      </main>

      <FinalCtaAndFooter
        onOpenConsultant={handleGoToConsultantSection}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      <UnlockReportModal
        isOpen={isUnlockModalOpen}
        onClose={() => setIsUnlockModalOpen(false)}
        answers={answers}
        initialLead={leadInfo}
        onUnlockReport={handleUnlockReport}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </div>
  );
}
