import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Send, CheckCircle2, Copy, Check } from 'lucide-react';

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const quickSubjects = [
  'Proje Teklifi',
  'Staj / İş Fırsatı',
  'İş Birliği',
  'Soru & Tanışma',
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Proje Teklifi',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('yazgulufurkan6@gmail.com').then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Lütfen adınızı, e-posta adresinizi ve mesajınızı eksiksiz doldurunuz.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Lütfen geçerli bir e-posta adresi giriniz.');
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
          subject: formData.subject,
          message: formData.message,
          time: new Date().toLocaleString('tr-TR'),
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: 'Proje Teklifi', message: '' });
    } catch (error) {
      console.error('EmailJS hatası:', error);
      setErrorMessage(
        'Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya doğrudan e-posta ile ulaşın.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-transparent py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
            İletişim
          </h2>
          <p className="text-sm text-zinc-400">
            Projeler, staj fırsatları veya tanışmak için doğrudan ulaşabilirsiniz
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sol: İletişim Bilgileri */}
          <div className="lg:col-span-5 bg-[#0d0d0d] border border-white/10 rounded-xl p-6 space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1.5">
                Bağlantı Kanalları
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                E-posta veya GitHub üzerinden mesajlarınıza en kısa sürede dönüş
                yapıyorum.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#141414] border border-white/[0.06] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Mail size={16} className="text-zinc-300 shrink-0" />
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-zinc-500">
                    E-posta
                  </span>
                  <a
                    href="mailto:yazgulufurkan6@gmail.com"
                    className="text-sm text-zinc-200 hover:text-white transition-colors truncate block"
                  >
                    yazgulufurkan6@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                type="button"
                aria-label="E-posta adresini kopyala"
                className="px-2.5 py-1.5 rounded-md bg-[#1f1f1f] hover:bg-white hover:text-black text-zinc-300 border border-white/10 text-xs flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
              >
                {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedEmail ? 'Kopyalandı' : 'Kopyala'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-[#141414] border border-white/[0.06] flex items-center gap-3">
              <MapPin size={16} className="text-zinc-300 shrink-0" />
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-zinc-500">
                  Konum
                </span>
                <span className="text-sm text-zinc-200">
                  Sivas / İstanbul, Türkiye
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center gap-3">
              <a
                href="https://github.com/FurkanYazgulu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg bg-[#141414] border border-white/10 text-zinc-300 hover:bg-white hover:text-black transition-colors"
              >
                <GithubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-[#141414] border border-white/10 text-zinc-300 hover:bg-white hover:text-black transition-colors"
              >
                <LinkedinIcon />
              </a>
              <a
                href="mailto:yazgulufurkan6@gmail.com"
                aria-label="E-posta Gönder"
                className="p-2.5 rounded-lg bg-[#141414] border border-white/10 text-zinc-300 hover:bg-white hover:text-black transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Sağ: Form */}
          <div className="lg:col-span-7 bg-[#0d0d0d] border border-white/10 rounded-xl p-6">
            {isSubmitted ? (
              <div className="py-10 text-center flex flex-col items-center">
                <CheckCircle2 size={32} className="text-white mb-3" />
                <h3 className="text-lg font-semibold text-white mb-1.5">
                  Mesajınız İletildi
                </h3>
                <p className="text-sm text-zinc-400 max-w-sm mb-6">
                  İletişime geçtiğiniz için teşekkür ederim. En kısa sürede
                  dönüş yapacağım.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setErrorMessage('');
                  }}
                  type="button"
                  className="px-4 py-2 rounded-lg bg-[#1a1a1a] hover:bg-white hover:text-black text-sm text-white border border-white/15 transition-colors cursor-pointer"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMessage && (
                  <div className="p-3 rounded-lg bg-[#181818] border border-white/20 text-zinc-200 text-sm">
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs text-zinc-400 mb-1.5"
                    >
                      Adınız & Soyadınız
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ahmet Yılmaz"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141414] border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-white/40 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs text-zinc-400 mb-1.5"
                    >
                      E-posta Adresiniz
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="ahmet@ornek.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141414] border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-white/40 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-zinc-400 mb-1.5">
                    Konu
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickSubjects.map((sub) => {
                      const isSelected = formData.subject === sub;
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, subject: sub }))
                          }
                          className={`px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-white text-black font-medium'
                              : 'bg-[#141414] text-zinc-400 border border-white/10 hover:text-white'
                          }`}
                        >
                          {sub}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs text-zinc-400 mb-1.5"
                  >
                    Mesajınız
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Mesajınızı buraya yazabilirsiniz..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#141414] border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-white/40 transition-colors resize-none"
                    required
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-black text-sm font-semibold flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Gönderiliyor...' : 'Mesajı Gönder'}</span>
                    <Send size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

/*
  KOD ÖZETİ (Contact.jsx):
  - `#contact` bölümüdür; sol sütunda e-posta/konum/sosyal bağlantıları, sağ sütunda ise kontrollü iletişim formunu barındırır.
  - `formData` state'i (`name`, `email`, `subject`, `message`) tüm form alanlarını tek bir nesnede yönetir; `handleInputChange` her yazışta ilgili alanı günceller ve eski hata mesajını temizler.
  - `handleCopyEmail` modern tarayıcıların `navigator.clipboard.writeText` API'sini kullanarak e-posta adresini panoya kopyalar ve 2.5 saniyeliğine "Kopyalandı" bilgisini gösterir.
  - `handleSubmit` önce boş alan ve Regex e-posta format kontrolü yapar; doğrulama geçerse `.env` dosyasındaki `VITE_EMAILJS_*` anahtarlarıyla `emailjs.send` üzerinden arka uç (backend) sunucusuna ihtiyaç duymadan e-posta gönderir.
  - `isSubmitting` gönderim sırasında çift tıklamayı engeller, `isSubmitted` ise başarılı gönderim sonrası teşekkür ekranını gösterir.
*/
