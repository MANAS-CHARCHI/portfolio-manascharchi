import { motion, useScroll, useSpring } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { useTelemetry } from './hooks/useTelemetry';
import { MagneticCursor } from './components/physics/MagneticCursor';
import { PhysicsBackground } from './components/physics/PhysicsBackground';
import { SkillPhysicsCanvas } from './components/physics/SkillPhysicsCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TelemetrySection } from './components/TelemetrySection';
import { LifeTimelineSection } from './components/life/LifeTimelineSection';
import { ContactSection } from './components/ContactSection';

function PortfolioShell() {
  const { leetcode, github, loading, lastUpdated, refresh } = useTelemetry();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="architectural-grid relative min-h-screen">
      {/* Sparse full-page floating tech logo physics field */}
      <PhysicsBackground />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent-3)]"
      />

      <MagneticCursor />
      <Navbar />

      <main className="relative z-20">
        {/* 1. Hero + Copy Email */}
        <HeroSection />

        {/* 2. Experience */}
        <ExperienceSection />

        {/* 3. Education & Achievements */}
        <CredentialsSection />

        {/* 4. Top 3 Projects (3D Flip Cards) */}
        <ProjectsSection />

        {/* 5. Interactive Skill Physics Playground */}
        <section id="skills" className="mx-auto max-w-7xl px-4 py-8 md:py-11">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                04 // Interactive Stack Physics
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
                Technical Capabilities
              </h2>
            </div>
            <p className="max-w-md text-xs text-[var(--text-secondary)] sm:text-sm">
              Python backend frameworks, relational &amp; vector storage, AWS/Docker/NGINX ops, and LangGraph/LangChain AI systems.
            </p>
          </div>

          <SkillPhysicsCanvas />
        </section>

        {/* 6. LeetCode & GitHub Click-to-Flip Telemetry */}
        <TelemetrySection
          leetcode={leetcode}
          github={github}
          loading={loading}
          lastUpdated={lastUpdated}
          onRefresh={refresh}
        />

        {/* 7. Interactive Life Timeline (2001–2099) */}
        <LifeTimelineSection />

        {/* 8. Contact */}
        <ContactSection />
      </main>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}

export default App;
