import React from 'react';
import { Mail } from 'lucide-react';

// GitHub ve LinkedIn vektörel ikon bileşenleri
const GithubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const Hero = () => {
  return (
    <section id="home" className="bg-transparent pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 items-center gap-12">
        {/* Sol sütun: İsim, kısa tanıtım metni, GitHub butonu ve sosyal ikonlar */}
        <div className="md:col-span-6">
          <p className="text-xl sm:text-2xl font-semibold text-white mb-4">
            Furkan Yazgülü
          </p>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md mb-7">
            Sivas Cumhuriyet Üniversitesi Bilişim Sistemleri ve Teknolojileri
            bölümünde öğrenciyim. Kullanıcıya görünen arayüzden sunucu ve
            veritabanı katmanına kadar uçtan uca ürün geliştirmeyi hedefliyorum.
          </p>

          <div className="mb-7">
            <a
              href="https://github.com/FurkanYazgulu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2.5 rounded-md bg-[#52525b]/70 hover:bg-[#52525b] text-white text-sm font-medium border border-white/10 transition-colors"
            >
              GitHub Profilim
            </a>
          </div>

          <div className="flex items-center gap-4 text-white">
            <a
              href="https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-zinc-400 transition-colors"
            >
              <LinkedinIcon />
            </a>
            <a
              href="https://github.com/FurkanYazgulu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-zinc-400 transition-colors"
            >
              <GithubIcon />
            </a>
            <a
              href="mailto:yazgulufurkan6@gmail.com"
              aria-label="E-posta"
              className="hover:text-zinc-400 transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Sağ sütun: Ana unvan başlığı */}
        <div className="md:col-span-6 flex md:justify-end">
          <div className="md:text-right">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]">
              Full Stack
              <br />
              Developer
            </h1>
            <div className="mt-4 h-[1px] w-24 bg-white/30 md:ml-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

/*
  KOD ÖZETİ (Hero.jsx):
  - Sayfanın ilk görünen karşılama (`#home`) bölümüdür; arka planı `bg-transparent` olduğu için arkasındaki kara delik animasyonu görünür kalır.
  - Masaüstünde 12 sütunlu grid (`md:grid-cols-12`) ile ikiye bölünür; mobilde tek sütun olarak alt alta dizilir.
  - Sol 6 sütunda (`md:col-span-6`) ad-soyad, üniversite/hedef tanıtımı, `GitHub Profilim` bağlantısı ve özel SVG ikonlardan (`GithubIcon`, `LinkedinIcon`, `Mail`) oluşan sosyal medya satırı bulunur.
  - Sağ 6 sütunda ise büyük tipografiyle `Full Stack Developer Adayı` ana başlığı ve altında ince ayırıcı çizgi yer alır.
*/
