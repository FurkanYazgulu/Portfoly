import { Icon, pageSection, panel, primary, SectionHeading, wrap } from './ui';

const services = [
  {
    icon: 'layout',
    title: 'Frontend Geliştirme',
    text: 'Modern, duyarlı ve kullanıcı odaklı web arayüzleri geliştiriyorum.',
  },
  {
    icon: 'server',
    title: 'Backend Geliştirme',
    text: 'Uygulamalar için güvenilir API’ler ve düzenli veri yapıları üzerine çalışıyorum.',
  },
  {
    icon: 'layers',
    title: 'Full Stack Çözümler',
    text: 'Arayüzden veritabanına, bir web uygulamasının tüm parçalarını bir araya getiriyorum.',
  },
];

export default function Services({ onNavigate }) {
  return (
    <section id="hizmetler" className={pageSection}>
      <div className={`${wrap} animate-fade-up`}>
        <SectionHeading index="01" title="Hizmetler & Odak Alanları" />
        <p className="mb-8 max-w-[640px] text-base leading-relaxed text-zinc-300">
          Arayüz tasarımından sunucu ve veritabanı mimarisine kadar modern web
          teknolojileriyle uçtan uca projeler geliştiriyorum.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map(({ icon, title, text }) => (
            <article key={title} className={`${panel} p-6 lg:p-7`}>
              <span className="mb-6 inline-grid size-11 place-items-center rounded-xl border border-edge bg-white/5 text-accent transition-all duration-300 group-hover:scale-110 group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white">
                <Icon name={icon} />
              </span>
              <h2 className="mb-2 font-display text-[22px] font-semibold tracking-tight text-white">
                {title}
              </h2>
              <p className="text-[15px] leading-relaxed text-zinc-300/90">
                {text}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="/iletisim"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/iletisim');
            }}
            className={primary}
          >
            İletişime Geç <Icon name="diagonal" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
