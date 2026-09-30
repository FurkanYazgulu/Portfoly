import React from 'react';
// lucide-react kütüphanesinden hazır "Mail" (zarf) ve "ArrowUp" (yukarı ok) ikonlarını alıyoruz
import { Mail, ArrowUp } from 'lucide-react';
 
// Aşağıdaki 3 fonksiyon (GithubIcon, LinkedinIcon, TwitterIcon), her biri kendi SVG çizimini
// döndüren küçük birer "component" (bileşen). lucide-react'ta bu 3 logo hazır olmadığı için
// kendimiz SVG kodu (vektörel çizim) yazarak elle tanımlıyoruz.
// "d=" içindeki uzun harf-rakam karmaşası, çizimin nasıl çizileceğini tarif eden matematiksel koordinatlardır;
// bunu elle yazmıyoruz, genelde bir tasarım aracından (Figma vs.) kopyalanır.
const GithubIcon = () => (
  // viewBox: SVG'nin çizim alanının sınırları. w-4 h-4: ikonun ekrandaki boyutu (16x16px).
  // fill-current: ikonun rengini, dıştaki elemanın "text-..." rengine göre ayarlar (yani dışarıdan renk kontrolü mümkün).
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
 
const LinkedinIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);
 
const TwitterIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
 
// Sayfanın en altındaki "Footer" (alt bilgi) bölümünü çizen ana fonksiyon/bileşen
const Footer = () => {

  // "Başa Dön" butonuna tıklanınca çalışacak fonksiyon.
  // window.scrollTo: tarayıcıyı belirtilen noktaya kaydırır.
  // top: 0 -> sayfanın en tepesine git. behavior: 'smooth' -> aniden değil, akıcı şekilde kaysın.
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    // <footer>: sayfanın en alt bölümünü temsil eden HTML etiketi (semantik olarak da doğru seçim).
    // (Not: Sayfa içi "İletişim" linki artık doğrudan yukarıdaki Contact bileşenine #contact ile gider)
    // bg-slate-100 dark:bg-[#0b0b0c]: aydınlık modda temiz açık gri, karanlık modda derin koyu antrasit
    // border-t border-slate-200 dark:border-zinc-900: üst kenara ince ayraç çizgisi
    // py-12: üstten/alttan iç boşluk. text-slate-600 dark:text-zinc-400: yazı rengi
    <footer className="bg-slate-100 dark:bg-[#0b0b0c] border-t border-slate-200 dark:border-zinc-900 py-12 text-slate-600 dark:text-zinc-400 transition-colors duration-300">
      
      {/* İçeriği ortalayan ve 3 eşit sütuna bölen ana kapsayıcı */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 items-center gap-6">

        {/* 1. SÜTUN (SOL): Logo ve alt yazı (Full Stack Developer) */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          {/* "Y" harfi kırmızı ve büyük, "azgülü" kısmı aydınlıkta koyu / karanlıkta beyaz */}
          <div className="flex items-center gap-1">
            <span className="text-2xl font-black text-red-500">Y</span>
            <span className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">azgülü</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1">
            Full Stack Developer
          </p>
        </div>

        {/* 2. SÜTUN (ORTA): Sosyal medya ikonları */}
        <div className="flex items-center justify-center space-x-6">
          {[
            { icon: <GithubIcon />, href: 'https://github.com/FurkanYazgulu', label: 'GitHub' },
            { icon: <LinkedinIcon />, href: 'https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/', label: 'LinkedIn' },
            { icon: <TwitterIcon />, href: 'https://x.com', label: 'Twitter / X' },
            { icon: <Mail size={16} />, href: 'mailto:yazgulufurkan6@gmail.com', label: 'Email' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              // bg-white dark:bg-zinc-900: Aydınlıkta beyaz, karanlıkta koyu zemin
              className="p-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-red-500 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/20 shadow-xs transition-all duration-300"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* 3. SÜTUN (SAĞ): Telif hakkı yazısı ve "yukarı çık" butonu */}
        <div className="flex items-center justify-center md:justify-end gap-4 text-xs text-slate-500 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} Furkan Yazgülü. Tüm hakları saklıdır.</p>

          {/* Başa dön butonu */}
          <button
            onClick={scrollToTop}
            aria-label="Yukarı Çık"
            className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-white hover:bg-red-600 hover:border-red-600 shadow-xs transition-all duration-300 cursor-pointer"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
};

// Bu bileşeni başka dosyalarda kullanabilmek için dışarı açıyoruz
export default Footer;
 
