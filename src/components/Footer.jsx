import { wrap } from './ui';

export default function Footer({ onNavigate }) {
  const handleLink = (event, path) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="relative z-10 border-t border-edge bg-surface print:hidden">
      <div
        className={`${wrap} flex min-h-24 flex-wrap items-center justify-between gap-4 py-4 text-sm text-muted`}
      >
        <p>© {new Date().getFullYear()} Furkan Yazgülü — Full Stack Developer</p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="/hakkimda"
            onClick={(e) => handleLink(e, '/hakkimda')}
            className="hover:text-accent"
          >
            Hakkımda
          </a>
          <a
            href="/surec"
            onClick={(e) => handleLink(e, '/surec')}
            className="hover:text-accent"
          >
            Süreç
          </a>
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="hover:text-accent"
          >
            Ana Sayfa
          </a>
        </div>
      </div>
    </footer>
  );
}
