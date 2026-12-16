import { Icon, label, primary, wrap } from './ui';

export default function Hero({ onNavigate }) {
  return (
    <section
      id="anasayfa"
      className="relative isolate flex min-h-[810px] scroll-mt-0 items-end md:min-h-[756px] md:items-center"
    >
      <div className={`${wrap} relative pt-[350px] pb-[116px] md:pt-16 md:pb-10`}>
        <div className="max-w-[660px] [text-shadow:0_1px_8px_#000]">
          <p
            className={`${label} animate-fade-up mb-5 flex items-center gap-3 text-accent md:mb-6`}
          >
            <span className="h-px w-7 bg-accent/65" /> Furkan Yazgülü
          </p>
          <h1
            className="animate-fade-up font-display text-[clamp(48px,13.8vw,74px)] leading-[.94] font-bold tracking-[-.077em] text-white md:text-[clamp(68px,7.65vw,112px)]"
            style={{ animationDelay: '90ms' }}
          >
            Full Stack
            <br />
            <span>Developer</span>
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-[420px] text-base leading-[1.75] text-zinc-300 md:mt-7 md:text-[17px]"
            style={{ animationDelay: '180ms' }}
          >
            Sivas Cumhuriyet Üniversitesi Bilişim Sistemleri ve Teknolojileri
            öğrencisiyim; modern, işlevsel ve kullanıcı odaklı web deneyimleri
            geliştiriyorum.
          </p>
          <div
            className="animate-fade-up mt-7 flex flex-wrap gap-3 md:mt-8"
            style={{ animationDelay: '260ms' }}
          >
            <a
              className={primary}
              href="/hakkimda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/hakkimda');
              }}
            >
              Hakkımda{' '}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <Icon name="arrow" size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
