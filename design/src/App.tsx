import { LanguageProvider } from '@/content/Language';
import { ErrorBoundary } from '@/components/error-boundary';
import { Header } from '@/components/site/Header';
import { Hero } from '@/components/site/Hero';
import { Footer } from '@/components/site/Footer';
import {
  EnquireSection,
  ExpectSection,
  FaqSection,
  FamilySection,
  FhIntro,
  GlossarySection,
  StatusSection,
  TestSection,
  WhoSection,
} from '@/components/site/Sections';

export default function App() {
  return (
    <LanguageProvider>
      <ErrorBoundary>
        <div className="min-h-[100dvh]">
          <Header />
          <main id="main" tabIndex={-1}>
            <Hero />
            <FhIntro />
            <WhoSection />
            <FamilySection />
            <TestSection />
            <ExpectSection />
            <EnquireSection />
            <FaqSection />
            <GlossarySection />
            <StatusSection />
          </main>
          <Footer />
        </div>
      </ErrorBoundary>
    </LanguageProvider>
  );
}
