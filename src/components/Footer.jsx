import React from 'react';
// Lucide kütüphanesinden genel arayüz ikonlarını alıyoruz
import { Mail, ArrowUp } from 'lucide-react';

/**
 * EĞİTİM NOTU: SVG İkonları Nedir ve Neden Kullanılır?
 * --------------------------------------------------------------------------
 * SVG (Scalable Vector Graphics), piksellerden değil matematiksel çizgilerden oluşan
 * vektörel grafik formatıdır. Ne kadar yakınlaştırırsanız yakınlaştırın asla bulanıklaşmaz!
 * Sosyal medya logolarını harici büyük paketlere bağımlı kalmadan temiz SVG olarak tanımlamak
 * projemizi hem daha hızlı hem de hatasız yapar.
 */
const GithubIcon = () => (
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

/**
 * EĞİTİM NOTU: Footer (Sayfa Altı) Bileşeni
 * --------------------------------------------------------------------------
 * Her kaliteli web sitesinin en altında yer alan, telif hakkı, sosyal bağlantılar
 * ve sayfanın en tepesine hızlıca dönmeyi sağlayan kapanış bölümüdür.
 */
const Footer = () => {
  /**
   * EĞİTİM NOTU: Başa Dön (Scroll to Top) Fonksiyonu
   * --------------------------------------------------------------------------
   * Tarayıcının standart 'window.scrollTo' fonksiyonuna 'behavior: smooth'
   * parametresi vererek sayfanın yukarı doğru yağ gibi süzülerek kaymasını sağlarız.
   */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    /* 
      EĞİTİM NOTU - Footer Kapsayıcısı:
      - 'id="contact"': Navbar'daki veya butonlardaki 'İletişim' bağlantıları buraya kaydırır.
      - 'bg-[#0b0b0c]': Sayfanın geri kalanından (#121212) bir ton daha derin, estetik koyu renk.
      - 'border-t border-zinc-900': Üst bölümlerle arayı ayıran çok ince, şık koyu çizgi.
    */
    <footer id="contact" className="bg-[#0b0b0c] border-t border-zinc-900 py-12 text-zinc-400">
      
      {/* 
        EĞİTİM NOTU - 3 Kolonlu Simetrik Grid Mimarisi:
        'grid-cols-1 md:grid-cols-3':
        Standart 'flex justify-between' kullanıldığında sol ve sağ blokların yazı uzunlukları
        farklı olduğu için ortadaki eleman hafifçe sağa veya sola kayar.
        Ancak 3 eşit parçalı 'grid' kullandığımızda:
        - 1. Kolon: Sol tarafa yaslanır (Logo & Unvan).
        - 2. Kolon: Matematiksel olarak sayfanın TAM ORTASINA kilitlenir (Sosyal Medya İkonları).
        - 3. Kolon: Sağ tarafa yaslanır (Telif Hakkı ve Yukarı Çık Butonu).
      */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 items-center gap-6">

        {/* 1. SÜTUN (SOL): LOGO VE KISA SLOGAN */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-1">
            <span className="text-2xl font-black text-red-500">Y</span>
            <span className="text-2xl font-bold text-white">azgülü</span>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Full Stack Developer
          </p>
        </div>

        {/* 
          2. SÜTUN (TAM MERKEZ): SOSYAL MEDYA İKONLARI
          - 'space-x-6': İkonlar arasında 24px rahat dokunma ve tıklama mesafesi bırakır.
          - 'mailto:': E-posta linkine tıklandığında ziyaretçinin varsayılan e-posta istemcisini (Outlook, Gmail vb.) açar.
        */}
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
              /* 
                - 'p-2.5 rounded-full': İkonun etrafına dairesel bir buton açar.
                - 'bg-zinc-900 border border-zinc-800': Koyu zemin ve ince çerçeve.
                - 'hover:border-red-500 hover:text-red-500': Üstüne gelince kırmızı parlar.
                - 'hover:shadow-lg hover:shadow-red-500/20': Kırmızı ışıltı yayar.
              */
              className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-red-500 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* 3. SÜTUN (SAĞ): TELİF HAKKI VE TEPENİN BUTONU */}
        <div className="flex items-center justify-center md:justify-end gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Furkan Yazgülü. Tüm hakları saklıdır.</p>

          {/* 
            EN YUKARI ÇIK BUTONU:
            Sayfa kaydırıldıktan sonra tek tıklamayla en başa dönmeyi sağlar.
            - 'hover:bg-red-600': Fareyle üzerine gelince kırmızı dolar.
          */}
          <button
            onClick={scrollToTop}
            aria-label="Yukarı Çık"
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
