import React from 'react';

// Yaklaşımı özetleyen 3 numaralı kart verisi
const approaches = [
  { num: '01', text: 'Üreterek öğrenme ve küçük çalışan projeler' },
  { num: '02', text: 'Git ile versiyonlama & GitHub üzerinde açık kod' },
  { num: '03', text: 'Anlamak ve gözden geçirmek için bilinçli AI kullanımı' },
];

const About = () => {
  return (
    <section id="about" className="bg-transparent py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        {/* Başlık ve Giriş */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
            Hakkımda
          </h2>
          <p className="text-sm font-medium text-zinc-300 mb-4">
            Furkan Yazgülü | Full Stack Developer
          </p>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Sivas Cumhuriyet Üniversitesi Bilişim Sistemleri ve Teknolojileri
            bölümünde öğrenciyim. Hedefim, kullanıcıya görünen arayüzden sunucu
            ve veritabanı katmanına kadar uçtan uca ürün geliştirebilen bir
            Full Stack Developer olmak.
          </p>
        </div>

        {/* Yaklaşımım */}
        <div className="max-w-4xl mx-auto mb-8">
          <h3 className="text-base font-semibold text-white text-center mb-3">
            Yaklaşımım
          </h3>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed text-center max-w-3xl mx-auto mb-6">
            Yazılımı izleyerek değil, üreterek öğreniyorum. Her aşamayı küçük
            ama çalışan bir projeyle tamamlıyor, kodumu Git ile versiyonluyor ve
            GitHub üzerinden açık tutuyorum. Yapay zeka araçlarını hazır kod
            üretmek için değil, anlamadığım noktaları çözmek ve kodumu gözden
            geçirmek için kullanıyorum.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {approaches.map((item) => (
              <div
                key={item.num}
                className="bg-[#121212] border border-white/10 rounded-lg px-4 py-3.5 flex items-center gap-3"
              >
                <span className="w-7 h-7 rounded bg-white text-black text-xs font-bold flex items-center justify-center shrink-0">
                  {item.num}
                </span>
                <span className="text-sm text-zinc-300 leading-snug">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub Bağlantısı */}
        <p className="text-sm text-zinc-400 text-center">
          İletişim ve projelerime{' '}
          <a
            href="https://github.com/FurkanYazgulu"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline underline-offset-4 hover:text-zinc-300 transition-colors font-medium"
          >
            GitHub profilimden
          </a>{' '}
          ulaşabilirsiniz.
        </p>
      </div>
    </section>
  );
};

export default About;

/*
  KOD ÖZETİ (About.jsx):
  - `#about` bölümüdür; üniversite, bölüm ve Full Stack hedeflerini ortalanmış bir düzen (`max-w-3xl mx-auto text-center`) içinde sunar.
  - "Yaklaşımım" alt başlığının hemen altında `approaches` dizisinden gelen 3 numaralı kart (`01`, `02`, `03`) `grid-cols-1 md:grid-cols-3` ile yan yana dizilir.
  - En altta GitHub profiline (`target="_blank" rel="noopener noreferrer"` güvenlik nitelikleriyle) doğrudan bağlantı yer alır.
*/
