import { useEffect } from 'react';
import { Icon, primary } from './ui';

export default function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 print:static print:block print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      {/* Karartma arka planı */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm print:hidden"
        onClick={onClose}
      />

      {/* CV Önizleme Kartı */}
      <div className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#111111] text-zinc-200 shadow-2xl print:max-h-none print:overflow-visible print:rounded-none print:border-none print:bg-white print:text-black print:shadow-none">
        {/* Üst Araç Çubuğu */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#111111]/95 backdrop-blur-md px-6 py-4 print:hidden">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
            Özgeçmiş Önizleme
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className={`${primary} !min-h-10 !px-4 !text-xs`}
            >
              <Icon name="download" size={15} /> PDF İndir / Yazdır
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Önizlemeyi kapat"
              className="inline-grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:bg-white hover:text-black cursor-pointer"
            >
              <Icon name="close" size={17} />
            </button>
          </div>
        </div>

        {/* CV İçeriği (Ekranda koyu tema, PDF/Yazdırma modunda temiz beyaz A4) */}
        <div className="space-y-6 p-6 sm:p-8 print:p-0">
          <header className="border-b border-white/10 pb-5 print:border-zinc-300">
            <h2
              id="cv-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white print:text-black"
            >
              Furkan Yazgülü
            </h2>
            <p className="mt-1 text-sm font-medium text-zinc-300 print:text-zinc-700">
              Full Stack Developer Adayı
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-400 print:text-zinc-600">
              <span>yazgulufurkan6@gmail.com</span>
              <span>github.com/FurkanYazgulu</span>
              <span>Sivas / İstanbul, Türkiye</span>
            </div>
          </header>

          <section>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2 print:text-zinc-600">
              Özet & Hedef
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300 print:text-zinc-800">
              Sivas Cumhuriyet Üniversitesi Bilişim Sistemleri ve Teknolojileri
              bölümünde öğrenim görüyorum. Kullanıcıya görünen arayüzden sunucu ve
              veritabanı katmanına kadar uçtan uca ürün geliştirebilen bir Full
              Stack Developer olmayı hedefliyorum.
            </p>
          </section>

          <section>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2 print:text-zinc-600">
              Eğitim
            </h3>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-white print:text-black">
                Sivas Cumhuriyet Üniversitesi
              </p>
              <span className="text-xs text-zinc-400 print:text-zinc-600">
                Devam Ediyor
              </span>
            </div>
            <p className="text-sm text-zinc-300 print:text-zinc-700">
              Bilişim Sistemleri ve Teknolojileri
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2 print:text-zinc-600">
                Mevcut Temel
              </h3>
              <ul className="space-y-1 text-sm text-zinc-300 print:text-zinc-800">
                <li>• Semantik HTML5, CSS3 (Flexbox & Grid)</li>
                <li>• JavaScript (ES6+), Responsive Tasarım</li>
                <li>• Git, GitHub, npm</li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2 print:text-zinc-600">
                Odak & Yol Haritası
              </h3>
              <ul className="space-y-1 text-sm text-zinc-300 print:text-zinc-800">
                <li>• React, Bileşen Mimarisi, Tailwind CSS</li>
                <li>• Node.js, REST API, JWT Kimlik Doğrulama</li>
                <li>• PostgreSQL, Redis, Linux & CI/CD</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2 print:text-zinc-600">
              Çalışma Yaklaşımı
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300 print:text-zinc-800">
              Her aşamayı küçük ama çalışan projelerle tamamlayarak öğreniyor,
              kodlarımı Git ile versiyonlayıp GitHub üzerinden açık tutuyorum.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
