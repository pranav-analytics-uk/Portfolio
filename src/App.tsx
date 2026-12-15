import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import HeroCampaignSection from './components/HeroCampaignSection';
import PublishedWorkSection from './components/PublishedWorkSection';
import ContactSection from './components/ContactSection';
import ConsentBanner from './components/ConsentBanner';

export default function App() {
  return (
    <main style={{ background: 'rgb(var(--ink))', overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ExperienceSection />
      <HeroCampaignSection />
      <PublishedWorkSection />
      <ContactSection />
      <ConsentBanner />
    </main>
  );
}
