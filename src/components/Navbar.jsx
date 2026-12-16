import { useState } from 'react';
import { Icon } from './ui';

const links = [
  ['Ana Sayfa', '/'],
  ['Hakkımda', '/hakkimda'],
  ['Süreç', '/surec'],
  ['Hizmetler', '/hizmetler'],
];

export default function Navbar({ currentPath, onNavigate }) {
  const [open, setOpen] = useState(false);

  const handleLink = (event, path) => {
    event.preventDefault();
    setOpen(false);
    onNavigate(path);
  };

  return (
    <header className="fixed inset-x-0 top-4 z-30 px-4 md:top-6 md:px-8 print:hidden">
      <div className="relative mx-auto max-w-[1168px]">
        <nav
          aria-label="Ana menü"
          className="flex h-[62px] items-center justify-between gap-2 rounded-full border border-edge bg-surface/95 backdrop-blur-md px-2.5 shadow-lg shadow-black/25 md:px-3.5"
        >
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-edge bg-white/5 font-display text-[17px] font-bold tracking-[-.09em] transition-all duration-300 hover:scale-105 hover:border-white/30 hover:bg-white/10"
            aria-label="Furkan Yazgülü — Ana Sayfa"
          >
            FY<span className="text-accent">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex lg:gap-9">
            {links.map(([title, href]) => {
              const isActive = currentPath === href;
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex min-h-11 items-center text-sm transition-colors duration-200 after:absolute after:bottom-2.5 after:left-0 after:h-[1.5px] after:bg-white after:transition-all after:duration-300 ${
                    isActive
                      ? 'font-medium text-white after:w-full'
                      : 'text-muted hover:text-white after:w-0 hover:after:w-full'
                  }`}
                >
                  {title}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/iletisim"
              onClick={(e) => handleLink(e, '/iletisim')}
              aria-current={currentPath === '/iletisim' ? 'page' : undefined}
              className={`group inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all duration-300 ${
                currentPath === '/iletisim'
                  ? 'border-white bg-white text-black'
                  : 'border-white/15 bg-white/5 hover:border-white/40 hover:bg-white hover:text-black'
              }`}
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
              onClick={(e) => handleLink(e, href)}
              className={`flex min-h-11 items-center rounded-xl px-4 text-sm transition-colors ${
                currentPath === href
                  ? 'bg-white/10 font-medium text-white'
                  : 'text-muted hover:bg-white/5 hover:text-accent'
              }`}
            >
              {title}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
