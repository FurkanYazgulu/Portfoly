import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

// Menüde gösterilecek sayfa içi bölüm bağlantıları
const navLinks = [
  { name: 'Anasayfa', href: '#home' },
  { name: 'Hizmetler', href: '#services' },
  { name: 'Hakkımda', href: '#about' },
  { name: 'Süreç', href: '#skills' },
  { name: 'İletişim', href: '#contact' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Sayfa kaydırıldıkça ekranda görünen bölümü tespit edip aktif menü öğesini günceller
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollPosition + windowHeight >= documentHeight - 60) {
        setActiveSection('contact');
        return;
      }

      if (scrollPosition < 100) {
        setActiveSection('home');
        return;
      }

      const sectionIds = navLinks.map((link) => link.href.replace('#', ''));
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menü linkine tıklandığında ilgili bölüme yumuşak şekilde kaydırır
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
    }

    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/85 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Sol: Daire monogram logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="Anasayfaya dön"
          className="w-11 h-11 rounded-full bg-[#1a1a1a] border border-white/15 flex items-center justify-center text-white text-sm font-bold tracking-wider hover:border-white/40 transition-colors"
        >
          FY
        </a>

        {/* Orta: Masaüstü hap (pill) navigasyon çubuğu */}
        <nav className="hidden md:flex items-center gap-7 px-7 py-2.5 rounded-full bg-[#0f0f0f] border border-white/10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-0.5 text-sm transition-colors duration-200 ${isActive
                    ? 'text-white font-semibold'
                    : 'text-zinc-400 hover:text-white font-normal'
                  }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Sağ: İletişim çağrı butonu */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${activeSection === 'contact'
                ? 'bg-white text-black border-white'
                : 'bg-[#121212] text-zinc-200 border-white/15 hover:bg-white hover:text-black hover:border-white'
              }`}
          >
            İletişime Geç
          </a>
        </div>

        {/* Mobil: Menü aç/kapat butonu */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-zinc-300 hover:text-white p-2 focus:outline-none transition-colors"
          aria-label="Menüyü Aç/Kapat"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobil açılır menü listesi */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-b border-white/10 px-6 py-4 space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block text-sm py-2.5 px-3 rounded-lg transition-colors ${isActive
                    ? 'text-white font-semibold bg-white/10'
                    : 'text-zinc-400 hover:text-white'
                  }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;

/*
  KOD ÖZETİ (Navbar.jsx):
  - `sticky top-0 z-50` sınıfları sayesinde sayfa aşağı kaydırılsa bile üstte sabit kalır ve `backdrop-blur-md` ile arkasındaki içeriği bulanıklaştırır.
  - `activeSection` state'i kullanıcının o an hangi bölümde olduğunu tutar; `isMobileMenuOpen` ise mobildeki hamburger menünün açık/kapalı durumunu yönetir.
  - `useEffect` içindeki `handleScroll` fonksiyonu (scroll spy), `window.scrollY` ve bölümlerin `getBoundingClientRect()` konumlarına bakarak aktif menü öğesinin altındaki beyaz çizgiyi otomatik günceller.
  - `handleNavClick` varsayılan `#` sıçramasını `e.preventDefault()` ile durdurup `scrollIntoView({ behavior: 'smooth' })` ile yumuşak geçiş yapar ve mobilde menüyü otomatik kapatır.
*/
