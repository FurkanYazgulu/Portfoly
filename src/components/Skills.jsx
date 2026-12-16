import { Icon, label, pageSection, panel, secondary, SectionHeading, wrap } from './ui';

const steps = [
  {
    title: 'Keşif ve Planlama',
    text: 'İhtiyaçları anlar, hedefleri belirler ve projenin yol haritasını çıkarırım.',
  },
  {
    title: 'Tasarım',
    text: 'Sade, anlaşılır ve kullanıcıyı merkeze alan bir arayüz kurgularım.',
  },
  {
    title: 'Geliştirme',
    text: 'Tasarımı sürdürülebilir kodla çalışan bir uygulamaya dönüştürürüm.',
  },
  {
    title: 'Test ve İyileştirme',
    text: 'Farklı ekranlarda test eder, geri bildirimlerle deneyimi iyileştiririm.',
  },
];

export default function Skills({ onNavigate }) {
  return (
    <section id="surec" className={pageSection}>
      <div className={`${wrap} animate-fade-up`}>
        <SectionHeading index="03" title="Geliştirme Sürecim" />
        <p className="mb-8 max-w-[660px] text-base leading-relaxed text-zinc-300">
          Bir fikri planlama, tasarım, sürdürülebilir kodlama ve test
          aşamalarından geçirerek canlıya hazır hale getiriyorum.
        </p>
        <ol className="grid gap-4 sm:grid-cols-2">
          {steps.map(({ title, text }, index) => (
            <li key={title} className={`${panel} p-6 md:p-8`}>
              <span
                aria-hidden="true"
                className={`${label} mb-4 block text-zinc-400 transition-colors duration-300 group-hover:text-white`}
              >
                0{index + 1}
              </span>
              <h2 className="mb-2 font-display text-[22px] font-semibold tracking-tight text-white">
                {title}
              </h2>
              <p className="text-[15px] leading-relaxed text-zinc-300/90">
                {text}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="/hizmetler"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/hizmetler');
            }}
            className={secondary}
          >
            Hizmetler & Odak Alanları <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
