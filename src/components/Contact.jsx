import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { field, Icon, pageSection, panel, primary, SectionHeading, wrap } from './ui';

export default function Contact({ onOpenCv }) {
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
          subject: 'Portfolyo İletişim Formu — Furkan Yazgülü',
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
    <section id="iletisim" className={pageSection}>
      <div className={`${wrap} animate-fade-up`}>
        <SectionHeading index="04" title="İletişim" />
        <div className="grid gap-4 md:grid-cols-[.8fr_1.2fr]">
          <div className={`${panel} flex flex-col justify-between p-6 md:p-8`}>
            <div>
              <span className="mb-6 inline-grid size-11 place-items-center rounded-xl border border-edge bg-white/5 text-accent">
                <Icon name="mail" />
              </span>
              <h2 className="mb-3 font-display text-2xl font-semibold">
                Birlikte çalışalım
              </h2>
              <p className="max-w-xs leading-relaxed text-muted">
                Proje fikirleri, iş birliği fırsatları veya sorularınız için
                bana doğrudan ulaşabilirsiniz.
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
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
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
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white cursor-pointer"
                >
                  <Icon name="file" size={14} /> CV Önizle
                </button>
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
      </div>
    </section>
  );
}
