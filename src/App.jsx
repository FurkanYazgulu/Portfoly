import { useState, useEffect } from 'react';
import AccretionFlow from './components/AccretionFlow';
import Starfield from './components/Starfield';
import { HORIZON } from './components/spaceConfig';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

const ROUTES = {
  '/': {
    title: 'Furkan Yazgülü — Full Stack Developer | Kişisel Portfolyo',
    description:
      'Furkan Yazgülü kişisel portfolyosu. Sivas Cumhuriyet Üniversitesi Bilişim Sistemleri ve Teknolojileri öğrencisi, Full Stack Developer.',
  },
  '/hakkimda': {
    title: 'Hakkımda — Furkan Yazgülü | Full Stack Developer',
    description:
      'Furkan Yazgülü kimdir? Eğitim geçmişi, yazılım geliştirme yaklaşımı, Git ve Full Stack hedefleri hakkında detaylı bilgi.',
  },
  '/surec': {
    title: 'Geliştirme Süreci — Furkan Yazgülü',
    description:
      'Furkan Yazgülü yazılım geliştirme süreci: keşif ve planlama, sade tasarım, sürdürülebilir kodlama ve test adımları.',
  },
  '/hizmetler': {
    title: 'Hizmetler & Odak Alanları — Furkan Yazgülü',
    description:
      'Furkan Yazgülü tarafından sunulan Frontend geliştirme, Backend API tasarımı ve uçtan uca Full Stack web çözümleri.',
  },
  '/iletisim': {
    title: 'İletişim — Furkan Yazgülü',
    description:
      'Furkan Yazgülü ile proje, staj veya iş birliği için e-posta, GitHub ve LinkedIn üzerinden iletişime geçin.',
  },
};

const space = `${import.meta.env.BASE_URL}space/`;

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return ROUTES[clean] ? clean : '/';
}

function SpaceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 isolate overflow-hidden print:hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_46%,#ffffff0e_0%,#ffffff04_28%,transparent_58%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_29%,#0a0a0ab3_47%,#0a0a0a33_87%,transparent_100%)] md:bg-[linear-gradient(90deg,#0a0a0a38_0%,#0a0a0aa8_28%,#0a0a0aa8_43%,transparent_65%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a40_0%,transparent_22%,transparent_78%,#0a0a0a30_91%,transparent_100%)]" />
      <div
        className="absolute inset-0 opacity-[.03]"
        style={{ backgroundImage: `url(${space}grain.svg)` }}
      />
    </div>
  );
}

function BlackHoleCoreAndFlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden print:hidden"
    >
      <div className="absolute top-[94px] left-1/2 aspect-[1120/650] w-[min(115vw,620px)] -translate-x-1/2 md:top-[113px] md:right-[-1.8%] md:left-auto md:w-[min(66vw,960px)] md:translate-x-0">
        <span
          id="space-orbit-center"
          className="absolute"
          style={{
            top: `${(HORIZON.y / HORIZON.height) * 100}%`,
            left: `${(HORIZON.x / HORIZON.width) * 100}%`,
          }}
        />
        <div
          className="absolute rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            top: `${(HORIZON.y / HORIZON.height) * 100}%`,
            left: `${(HORIZON.x / HORIZON.width) * 100}%`,
            width: `${((HORIZON.radius * 2.04) / HORIZON.width) * 100}%`,
            height: `${((HORIZON.radius * 2.04) / HORIZON.height) * 100}%`,
            background:
              'radial-gradient(circle, #000000 74%, rgba(0,0,0,0.94) 88%, rgba(0,0,0,0) 100%)',
          }}
        />
        <AccretionFlow />
      </div>
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [cvOpen, setCvOpen] = useState(false);

  const navigate = (path) => {
    const next = normalizePath(path);
    if (next !== currentPath) {
      window.history.pushState({}, '', next);
      setCurrentPath(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTES[currentPath] ?? ROUTES['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  return (
    <>
      <SpaceBackdrop />
      <Starfield />
      <BlackHoleCoreAndFlow />
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className={`relative z-10 min-h-screen ${cvOpen ? 'print:hidden' : ''}`}>
        {currentPath === '/' && <Hero onNavigate={navigate} />}
        {currentPath === '/hakkimda' && (
          <About onNavigate={navigate} onOpenCv={() => setCvOpen(true)} />
        )}
        {currentPath === '/surec' && <Skills onNavigate={navigate} />}
        {currentPath === '/hizmetler' && <Services onNavigate={navigate} />}
        {currentPath === '/iletisim' && (
          <Contact onOpenCv={() => setCvOpen(true)} />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
