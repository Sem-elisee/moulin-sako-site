import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { IntroScreen } from '@/components/layout/IntroScreen';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { useHashNavigation } from '@/hooks/useHashNavigation';
import { useIntro } from '@/hooks/useIntro';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import { useScrollAnimations } from '@/hooks/useScrollAnimations';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { Commitments } from '@/sections/Commitments';
import { Hero } from '@/sections/Hero';
import { Horizon } from '@/sections/Horizon';
import { Industry } from '@/sections/Industry';
import { People } from '@/sections/People';
import { Process } from '@/sections/Process';
import { Ticker } from '@/sections/Ticker';
import { Vision } from '@/sections/Vision';

export default function App() {
  useScrollAnimations();
  const intro = useIntro();
  const scrollProgress = useScrollProgress();
  useRevealOnScroll();
  useHashNavigation();

  return (
    <div className="overflow-hidden bg-paper">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-300 focus:bg-night focus:px-5 focus:py-3 focus:text-[14px] focus:font-semibold focus:text-white"
      >
        Aller au contenu
      </a>

      {!intro.skipped && <IntroScreen done={intro.done} onSkip={intro.finish} />}
      <ScrollProgress progress={scrollProgress} />
      <Header />

      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero introSkipped={intro.skipped} />
        <Ticker />
        <Vision />
        <Industry />
        <Process />
        <People />
        <Commitments />
        <Horizon />
      </main>

      <Footer />
    </div>
  );
}
