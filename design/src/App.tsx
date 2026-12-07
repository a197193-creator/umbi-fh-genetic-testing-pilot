import { Header } from '@/components/site/Header';
import { Hero } from '@/components/site/Hero';
import { Footer } from '@/components/site/Footer';
import {
  EnquireSection,
  ExpectSection,
  FaqSection,
  FhIntro,
  StatusSection,
  TestSection,
  WhoSection,
} from '@/components/site/Sections';

export default function App() {
  return (
    <div className="min-h-[100dvh]">
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <FhIntro />
        <WhoSection />
        <TestSection />
        <ExpectSection />
        <EnquireSection />
        <FaqSection />
        <StatusSection />
      </main>
      <Footer />
    </div>
  );
}
