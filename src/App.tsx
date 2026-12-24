import { useEffect, useState } from 'react';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioEditor } from './components/PortfolioEditor';
import { ProjectDetails } from './components/ProjectDetails';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROJECTS, SITE_CONFIG } from './data/portfolioData';

function getProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const isEditorRoute = import.meta.env.DEV && pathname === '/editor';
  const activeSlug = getProjectSlugFromPath(pathname);
  const activeProject = activeSlug
    ? PROJECTS.find((p) => p.slug === activeSlug) ?? null
    : null;

  useEffect(() => {
    if (isEditorRoute) {
      document.title = `Editor — ${SITE_CONFIG.name}`;
    } else if (activeProject) {
      document.title = `${activeProject.title} — ${SITE_CONFIG.name}`;
    } else {
      document.title = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
    }
  }, [activeProject, isEditorRoute]);

  const navigateHome = (sectionId?: string) => {
    const scrollTarget = () => {
      if (!sectionId || sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setPathname('/');
      requestAnimationFrame(() => {
        setTimeout(scrollTarget, 40);
      });
    } else {
      scrollTarget();
    }
  };

  const navigateToProject = (slug: string) => {
    const targetPath = `/projects/${slug}`;
    window.history.pushState({}, '', targetPath);
    setPathname(targetPath);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (isEditorRoute) {
    return <PortfolioEditor onBack={() => navigateHome('home')} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#111113] text-zinc-100">
      <Navbar
        onNavigateHome={navigateHome}
        isProjectView={Boolean(activeProject)}
      />

      {activeProject ? (
        <ProjectDetails
          project={activeProject}
          onBackToProjects={() => navigateHome('projects')}
        />
      ) : (
        <main className="flex-1">
          <Hero onViewWork={() => navigateHome('projects')} />
          <About />
          <ProjectsSection onSelectProject={navigateToProject} />
          <ExperienceSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>
      )}

      <Footer />
    </div>
  );
}

export default App;
