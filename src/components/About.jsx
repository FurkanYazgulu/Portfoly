import { Icon, pageSection, panel, primary, secondary, SectionHeading, wrap } from './ui';

export default function About({ onNavigate, onOpenCv }) {
  return (
    <section id="hakkimda" className={pageSection}>
      <div className={`${wrap} animate-fade-up`}>
        <SectionHeading index="02" title="Hakkımda" />
        <div className={`${panel} p-6 md:p-8`}>
          <p className="max-w-[760px] text-base leading-[1.85] text-zinc-300 md:text-lg">
            Merhaba, ben{' '}
            <strong className="font-semibold text-white">Furkan Yazgülü</strong>.
            Sivas Cumhuriyet Üniversitesi{' '}
            <span className="text-white">Bilişim Sistemleri ve Teknolojileri</span>{' '}
            bölümünde öğrenim görüyorum. Hedefim, kullanıcıya görünen arayüzden
            sunucu ve veritabanı katmanına kadar uçtan uca ürün geliştirebilen
            bir <span className="text-white">Full Stack Developer</span> olmak.
          </p>
          <p className="mt-4 max-w-[760px] text-base leading-[1.85] text-zinc-300">
            Yazılımı izleyerek değil, üreterek öğrenmeyi benimsiyorum. Her
            aşamayı küçük ama çalışan bir projeyle tamamlıyor, kodumu Git ile
            versiyonluyor ve GitHub üzerinden açık tutuyorum.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {[
              'Bilişim Sistemleri ve Teknolojileri',
              'Web Geliştirme',
              'Full Stack Developer Adayı',
              'Git & GitHub',
            ].map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:text-white"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={onOpenCv} className={primary}>
            <Icon name="file" size={16} /> CV Önizle / İndir
          </button>
          <a
            href="/surec"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/surec');
            }}
            className={secondary}
          >
            Geliştirme Sürecim <Icon name="arrow" size={16} />
          </a>
          <a
            href="https://github.com/FurkanYazgulu"
            target="_blank"
            rel="noopener noreferrer"
            className={secondary}
          >
            GitHub Profilim <Icon name="diagonal" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
