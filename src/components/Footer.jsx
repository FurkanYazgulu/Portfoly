import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black/80 backdrop-blur-md border-t border-white/10 py-8 text-zinc-400">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p>© {new Date().getFullYear()} Furkan Yazgülü</p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/FurkanYazgulu"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Yukarı çık"
            className="p-2 rounded-lg bg-[#121212] border border-white/10 text-zinc-300 hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

/*
  KOD ÖZETİ (Footer.jsx):
  - Sayfanın en altındaki `<footer>` alanıdır; `new Date().getFullYear()` ile telif yılını her yıl otomatik günceller.
  - Sağ taraftaki buton `window.scrollTo({ top: 0, behavior: 'smooth' })` çağrısı ile kullanıcıyı sayfanın en tepesine yumuşak bir şekilde çıkarır.
*/
