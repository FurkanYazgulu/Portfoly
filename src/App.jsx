import { useState } from 'react';
import emailjs from '@emailjs/browser';
import AccretionFlow, { HORIZON } from './components/AccretionFlow';
import Starfield from './components/Starfield';

const links = [
  ['Ana Sayfa', '#anasayfa'],
  ['Hizmetler', '#hizmetler'],
  ['Hakkımda', '#hakkimda'],
  ['Süreç', '#surec'],
];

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

const paths = {
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  diagonal: (
    <>
      <path d="M6 18 18 6" />
      <path d="M8 6h10v10" />
    </>
  ),
  down: (
    <>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18m-13 4-2 2 2 2m8-4 2 2-2 2m-3-5-2 6" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01M12 7.5h5m-5 9h5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

function Icon({ name, size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const wrap = 'mx-auto w-full max-w-[1248px] px-6 md:px-10';
const panel =
  'group relative overflow-hidden rounded-2xl border border-edge bg-surface/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#151515]/95 hover:shadow-[0_14px_40px_-16px_rgba(255,255,255,0.14)]';
const label = 'font-mono text-sm tracking-[0.18em] uppercase';
const primary =
  'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/25 bg-[#262626] px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-[#333333] hover:shadow-[0_8px_24px_-8px_rgba(255,255,255,0.22)] disabled:opacity-50 cursor-pointer';
const secondary =
  'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/15 bg-surface/90 px-6 text-sm font-medium text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#1d1d1d] hover:text-white';
const space = `${import.meta.env.BASE_URL}space/`;

function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-30 px-4 md:top-6 md:px-8">
      <div className="relative mx-auto max-w-[1168px]">
        <nav
          aria-label="Ana menü"
          className="flex h-[62px] items-center justify-between gap-2 rounded-full border border-edge bg-surface/95 backdrop-blur-md px-2.5 shadow-lg shadow-black/25 md:px-3.5"
        >
          <a
            href="#anasayfa"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-edge bg-white/5 font-display text-[17px] font-bold tracking-[-.09em] transition-all duration-300 hover:scale-105 hover:border-white/30 hover:bg-white/10"
            aria-label="Furkan Yazgülü — Ana Sayfa"
          >
            FY<span className="text-accent">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex lg:gap-9">
            {links.map(([title, href]) => (
              <a
                key={href}
                href={href}
                className="relative inline-flex min-h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-white after:absolute after:bottom-2.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                {title}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#iletisim"
              onClick={() => setOpen(false)}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-medium transition-all duration-300 hover:border-white/40 hover:bg-white hover:text-black"
            >
              İletişim{' '}
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <Icon name="diagonal" size={15} />
              </span>
            </a>
            <button
              type="button"
              className="inline-grid size-11 place-items-center rounded-full border border-white/12 md:hidden"
              aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </nav>

        <div
          id="mobile-nav"
          hidden={!open}
          className="absolute inset-x-0 top-[70px] rounded-2xl border border-edge bg-surface p-2 shadow-xl md:hidden"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false);
              event.currentTarget.previousElementSibling
                ?.querySelector('button')
                ?.focus();
            }
          }}
        >
          {links.map(([title, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-4 text-sm text-muted hover:bg-white/5 hover:text-accent"
            >
              {title}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

function SpaceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 isolate overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_26%,#ffffff14_0%,#ffffff05_26%,transparent_58%)] md:bg-[radial-gradient(ellipse_at_68%_46%,#ffffff18_0%,#ffffff06_24%,transparent_56%)]" />
      <div
        className="absolute inset-0 bg-cover bg-[position:62%_center] md:bg-center opacity-25"
        style={{ backgroundImage: `url(${space}nebula.webp)` }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_29%,#0a0a0ad9_47%,#0a0a0a40_87%,transparent_100%)] md:bg-[linear-gradient(90deg,#0a0a0a45_0%,#0a0a0ac9_28%,#0a0a0ac9_43%,transparent_65%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0a55_0%,transparent_22%,transparent_78%,#0a0a0a38_91%,transparent_100%)]" />
      <div
        className="absolute inset-0 opacity-[.07]"
        style={{ backgroundImage: `url(${space}grain.svg)` }}
      />
    </div>
  );
}

function BlackHoleCoreAndFlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      <div className="absolute top-[94px] left-1/2 aspect-[1120/650] w-[min(115vw,620px)] -translate-x-1/2 md:top-[113px] md:right-[-1.8%] md:left-auto md:w-[min(66vw,960px)] md:translate-x-0">
        <span
          id="space-orbit-center"
          className="absolute"
          style={{
            top: `${(HORIZON.y / HORIZON.height) * 100}%`,
            left: `${(HORIZON.x / HORIZON.width) * 100}%`,
          }}
        />
        {/* Solid siyah olay ufku gölgesi Starfield'ın üstünde durur ve içindeki yıldızları tamamen örter */}
        <div
          className="absolute rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            top: `${(HORIZON.y / HORIZON.height) * 100}%`,
            left: `${(HORIZON.x / HORIZON.width) * 100}%`,
            width: `${((HORIZON.radius * 2.04) / HORIZON.width) * 100}%`,
            height: `${((HORIZON.radius * 2.04) / HORIZON.height) * 100}%`,
            background:
              'radial-gradient(circle, #000000 74%, rgba(0,0,0,0.94) 88%, rgba(0,0,0,0) 100%)',
          }}
        />
        <AccretionFlow />
      </div>
    </div>
  );
}

function Hero() {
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
            className="animate-fade-up mt-6 max-w-[400px] text-base leading-[1.75] text-zinc-300 md:mt-7 md:text-[17px]"
            style={{ animationDelay: '180ms' }}
          >
            Sivas Cumhuriyet Üniversitesi Bilişim Sistemleri ve Teknolojileri
            öğrencisiyim. Modern, işlevsel ve kullanıcı odaklı web deneyimleri
            geliştiriyorum.
          </p>
          <div
            className="animate-fade-up mt-7 flex flex-wrap gap-3 md:mt-8"
            style={{ animationDelay: '260ms' }}
          >
            <a className={primary} href="#iletisim">
              İletişime Geç{' '}
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <Icon name="diagonal" size={16} />
              </span>
            </a>
            <a className={secondary} href="#hakkimda">
              Hakkımda{' '}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <Icon name="arrow" size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className={`${wrap} absolute inset-x-0 bottom-0`}>
        <div className="flex h-[69px] items-center justify-between border-y border-white/10">
          <a
            href="#hizmetler"
            className={`${label} inline-flex min-h-11 items-center gap-3 text-muted hover:text-accent`}
          >
            <Icon name="down" size={16} /> Aşağı kaydır
          </a>
          <span aria-hidden="true" className="flex items-center gap-2">
            <span className="h-px w-9 bg-white/20" />
            <span className="size-1 rounded-full bg-accent/75" />
          </span>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ index, title }) {
  return (
    <div className="mb-8 md:mb-10">
      <p
        aria-hidden="true"
        className={`${label} mb-3.5 flex items-center gap-3 text-accent`}
      >
        {index} <span className="h-px w-7 bg-accent/45" />
      </p>
      <h2 className="font-display text-[clamp(34px,5vw,57px)] leading-[1.02] font-semibold tracking-[-.058em] bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
        {title}
      </h2>
    </div>
  );
}

const section = 'scroll-mt-24 py-16 md:py-[88px]';
const field =
  'mt-2 min-h-12 w-full rounded-xl border border-edge bg-surface px-4 py-3 text-sm text-white placeholder:text-muted hover:border-white/25 focus:outline-none focus:border-white/45';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
    if (isSubmitted) setIsSubmitted(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('yazgulufurkan6@gmail.com').then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Lütfen tüm alanları eksiksiz doldurun.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: 'Portfolyo İletişim Formu',
          message: formData.message,
          time: new Date().toLocaleString('tr-TR'),
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS hatası:', error);
      setErrorMessage(
        'Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya doğrudan e-posta ile ulaşın.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="iletisim" className={`${section} border-t border-white/10`}>
      <SectionHeading index="04" title="İletişim" />
      <div className="grid gap-4 md:grid-cols-[.8fr_1.2fr]">
        <div className={`${panel} flex flex-col justify-between p-6 md:p-8`}>
          <div>
            <span className="mb-6 inline-grid size-11 place-items-center rounded-xl border border-edge bg-white/5 text-accent">
              <Icon name="mail" />
            </span>
            <h3 className="mb-3 font-display text-2xl font-semibold">
              Birlikte çalışalım
            </h3>
            <p className="max-w-xs leading-relaxed text-muted">
              Proje fikirleri, iş birliği fırsatları veya sorularınız için
              doğrudan ulaşabilirsiniz.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-edge bg-white/[0.03] px-4 py-3">
              <a
                href="mailto:yazgulufurkan6@gmail.com"
                className="truncate text-sm text-accent hover:text-white"
              >
                yazgulufurkan6@gmail.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 text-xs font-medium text-muted hover:text-white cursor-pointer"
              >
                {copiedEmail ? 'Kopyalandı' : 'Kopyala'}
              </button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted">
              <a
                href="https://github.com/FurkanYazgulu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={`${panel} grid gap-5 p-6 md:p-8`}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Adınız
              <input
                className={field}
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
                placeholder="Ad Soyad"
              />
            </label>
            <label className="text-sm font-medium">
              E-posta
              <input
                className={field}
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
                placeholder="ornek@eposta.com"
              />
            </label>
          </div>

          <label className="text-sm font-medium">
            Mesajınız
            <textarea
              className={`${field} block resize-y`}
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              required
              placeholder="Mesajınızı yazın…"
            />
          </label>

          {errorMessage && (
            <p role="alert" className="text-sm text-red-400">
              {errorMessage}
            </p>
          )}
          {isSubmitted && (
            <p role="status" className="text-sm text-accent">
              Mesajınız başarıyla gönderildi. En kısa sürede dönüş yapacağım.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`${primary} justify-self-start`}
          >
            {isSubmitting ? 'Gönderiliyor...' : 'Mesajı Gönder'}{' '}
            <Icon name="diagonal" size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <SpaceBackdrop />
      <Starfield />
      <BlackHoleCoreAndFlow />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <div>
          <div className={wrap}>
            <section id="hizmetler" className={section}>
              <SectionHeading index="01" title="Hizmetler & Odak Alanları" />
              <div className="grid gap-4 md:grid-cols-3">
                {services.map(({ icon, title, text }) => (
                  <article key={title} className={`${panel} p-6 lg:p-7`}>
                    <span className="mb-6 inline-grid size-11 place-items-center rounded-xl border border-edge bg-white/5 text-accent transition-all duration-300 group-hover:scale-110 group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white">
                      <Icon name={icon} />
                    </span>
                    <h3 className="mb-2 font-display text-[22px] font-semibold tracking-tight text-white">
                      {title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-zinc-300/90">{text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="hakkimda" className={`${section} border-t border-white/10`}>
              <SectionHeading index="02" title="Hakkımda" />
              <div className={`${panel} p-6 md:p-8`}>
                <p className="max-w-[740px] text-base leading-[1.85] text-zinc-300 md:text-lg">
                  Merhaba, ben <span className="font-semibold text-white">Furkan Yazgülü</span>. Sivas Cumhuriyet Üniversitesi{' '}
                  <span className="text-white">Bilişim Sistemleri ve Teknolojileri</span> öğrencisiyim. Hedefim, kullanıcıya
                  görünen arayüzden sunucu ve veritabanı katmanına kadar uçtan uca
                  ürün geliştirebilen bir <span className="text-white">Full Stack Developer</span> olmak. Öğrendiklerimi
                  küçük ama çalışan projelere dönüştürmeyi, kodumu Git ile
                  versiyonlayıp GitHub üzerinden açık tutmayı önemsiyorum.
                </p>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {[
                    'Bilişim Sistemleri ve Teknolojileri',
                    'Web Geliştirme',
                    'Full Stack',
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
            </section>

            <section id="surec" className={`${section} border-t border-white/10`}>
              <SectionHeading index="03" title="Geliştirme Sürecim" />
              <ol className="grid gap-4 sm:grid-cols-2">
                {steps.map(({ title, text }, index) => (
                  <li key={title} className={`${panel} p-6 md:p-8`}>
                    <span
                      aria-hidden="true"
                      className={`${label} mb-4 block text-zinc-400 transition-colors duration-300 group-hover:text-white`}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="mb-2 font-display text-[22px] font-semibold tracking-tight text-white">
                      {title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-zinc-300/90">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <Contact />
          </div>
        </div>
      </main>

      <footer className="relative border-t border-edge bg-surface">
        <div
          className={`${wrap} relative z-10 flex min-h-24 flex-wrap items-center justify-between gap-x-5 py-4 text-sm text-muted`}
        >
          <p>© {new Date().getFullYear()} Furkan Yazgülü</p>
          <a
            href="#anasayfa"
            className="inline-flex min-h-11 items-center gap-2 hover:text-accent"
          >
            Yukarı dön <Icon name="diagonal" size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}
