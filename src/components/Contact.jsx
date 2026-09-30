import React, { useState } from 'react';
// EmailJS: Backend (sunucu) yazmadan, doğrudan tarayıcıdan e-posta göndermemizi sağlayan servis.
// Kurulum: npm install @emailjs/browser
import emailjs from '@emailjs/browser';
// lucide-react kütüphanesinden iletişim formunda ve bilgi kartlarında
// kullanacağımız modern ikonları içeri alıyoruz.
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MessageSquare,
  Clock,
  Sparkles,
  User,
  AtSign
} from 'lucide-react';

/**
 * EĞİTİM NOTU: Contact (İletişim) Bileşeni Nedir?
 * ---------------------------------------------------------------------------------
 * Bir portfolyo sitesinin en kritik bölümlerinden biridir. Ziyaretçilerin (müşteriler,
 * işverenler, staj sorumluları vb.) sizinle hızlıca temasa geçmesini sağlar.
 * 
 * Bu bileşende şunları öğreniyoruz:
 * 1. React State Yönetimi: Kullanıcının form alanlarına (input) yazdığı değerleri
 *    "useState" ile adım adım takip etme (kontrollü bileşen / controlled component).
 * 2. Form Gönderme & Doğrulama (Validation): Boş alan kontrolü ve kullanıcıya
 *    hata/başarı bildirimleri gösterme. Mesaj, EmailJS servisi ile arka planda
 *    (kullanıcının mail uygulaması açılmadan) doğrudan e-posta olarak gönderilir.
 * 3. Clipboard API (Panoya Kopyalama): E-posta adresinin yanındaki "Kopyala" butonuna
 *    basıldığında kullanıcının panosuna yazıyı kopyalama ve "Kopyalandı!" geri bildirimi verme.
 * 4. Tailwind CSS ile Modern Koyu Tema & Glassmorphism: İnce çerçeveler, yumuşak
 *    kırmızı parlamalar ve akıcı hover (üzerine gelme) animasyonları.
 * 5. EmailJS ile Asenkron (async/await) İstek Yapma: Bir dış servise istek atıp
 *    sonucu (başarılı / hatalı) bekleyerek arayüzü buna göre güncelleme.
 */

// GitHub, LinkedIn ve Twitter için özel SVG ikonları.
// Footer'daki gibi aynı standart ve renk uyumunu korumak için burada da kullanıyoruz.
const GithubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Contact = () => {
  // ---------------------------------------------------------------------------
  // 1. STATE (DURUM) TANIMLARI
  // ---------------------------------------------------------------------------

  // formData: Formdaki tüm giriş kutularının (input & textarea) değerlerini tek bir objede tutuyoruz.
  // Başlangıç değerleri boş metindir ("").
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Proje Teklifi', // Kullanıcıya pratiklik sağlamak için popüler bir varsayılan konu
    message: '',
  });

  // isSubmitting: Kullanıcı "Gönder" butonuna bastığında EmailJS isteği sürerken butonu pasif yapıp
  // "Gönderiliyor..." yazısı veya yüklenme animasyonu göstermek için kullanılan durum (boolean).
  const [isSubmitting, setIsSubmitting] = useState(false);

  // isSubmitted: Mesaj EmailJS üzerinden başarıyla gönderildikten sonra form kutusunun yerine
  // şık bir "Teşekkürler, mesajınız alındı!" ekranı getirmek için tutulan durum.
  const [isSubmitted, setIsSubmitted] = useState(false);

  // copyStatus: E-posta kopyala butonuna basıldığında "Kopyalandı!" rozetini geçici göstermek için.
  const [copiedEmail, setCopiedEmail] = useState(false);

  // errorMessage: Zorunlu alan eksikse, e-posta formatı hatalıysa veya EmailJS gönderimi
  // başarısız olursa kullanıcıya gösterilecek uyarı mesajı.
  const [errorMessage, setErrorMessage] = useState('');

  // Hızlı konu başlıkları (Kullanıcı dilerse tek tıkla konuyu seçebilir):
  const quickSubjects = [
    'Proje Teklifi',
    'Staj / İş Fırsatı',
    'İş Birliği',
    'Soru & Tanışma',
  ];

  // ---------------------------------------------------------------------------
  // 2. YARDIMCI FONKSİYONLAR & OLAY YÖNETİCİLERİ (HANDLERS)
  // ---------------------------------------------------------------------------

  // Form kutularına bir şey yazıldığında çalışan fonksiyon.
  // e.target.name ile hangi kutunun değiştiğini, e.target.value ile yeni değerini alır.
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // ...formData: mevcut değerleri koru, sadece değişen alanı güncelle (spread operator)
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Kullanıcı yazmaya başladığında varsa eski hata mesajını temizle
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  // E-postayı panoya kopyalama fonksiyonu
  const handleCopyEmail = () => {
    const emailToCopy = 'yazgulufurkan6@gmail.com';
    // modern tarayıcılarda panoya metin yazmak için Clipboard API kullanılır:
    navigator.clipboard.writeText(emailToCopy).then(() => {
      setCopiedEmail(true);
      // 2.5 saniye sonra "Kopyalandı" rozetini eski haline geri çevir
      setTimeout(() => {
        setCopiedEmail(false);
      }, 2500);
    });
  };

  // Form gönderildiğinde (submit olunca) çalışacak fonksiyon.
  // "async": İçinde "await" kullanabilmek için fonksiyonu asenkron yapıyoruz.
  // EmailJS isteği internet üzerinden gittiği için cevabı beklememiz gerekiyor.
  const handleSubmit = async (e) => {
    e.preventDefault(); // Sayfanın baştan yüklenmesini (tarayıcı varsayılanını) engelle

    // Basit doğrulama (Validation)
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Lütfen adınızı, e-posta adresinizi ve mesajınızı eksiksiz doldurunuz.');
      return;
    }

    // Basit e-posta format kontrolü
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Lütfen geçerli bir e-posta adresi giriniz.');
      return;
    }

    // Gönderim sürecini başlat
    setIsSubmitting(true);
    setErrorMessage('');

    // ─────────────────────────────────────────────────────────────
    // EĞİTİM NOTU: EmailJS ile Gerçek Mail Gönderme
    // ─────────────────────────────────────────────────────────────
    // EmailJS, e-postayı bizim yerimize kendi sunucularından gönderen bir servistir.
    // Kullanıcının mail uygulaması açılmaz; mesaj arka planda doğrudan sana ulaşır.
    //
    // emailjs.send(serviceId, templateId, templateParams, options) 4 parametre alır:
    //   1. Service ID  : EmailJS panelinde bağladığımız mail servisinin (Gmail vb.) kimliği.
    //   2. Template ID : EmailJS panelinde hazırladığımız mail şablonunun kimliği.
    //   3. Şablon değişkenleri: Şablondaki {{name}}, {{email}}, {{subject}}, {{message}}
    //      ve {{time}} alanlarının yerine yazılacak değerler. Buradaki anahtar isimleri,
    //      şablondaki değişken isimleriyle BİREBİR aynı olmak zorundadır.
    //   4. Public Key  : Hesabını tanımlayan herkese açık anahtar (Account > General).
    //
    // import.meta.env.VITE_...: Bu kimlikleri kodun içine yazmak yerine projenin kök
    //   dizinindeki ".env" dosyasından okuyoruz (Vite kullanıyorsan). Böylece anahtarlar
    //   kod içinde dağınık durmaz ve ortama göre kolayca değiştirilebilir.
    //   (Create React App kullanıyorsan: process.env.REACT_APP_... yazılır.)
    //
    // try / catch / finally:
    //   try     -> Göndermeyi dene.
    //   catch   -> İnternet yoksa veya EmailJS hata verirse buraya düşer, kullanıcıya hata gösterilir.
    //   finally -> Başarılı da olsa hatalı da olsa çalışır; "Gönderiliyor..." durumunu kapatır.
    // ─────────────────────────────────────────────────────────────
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          // time: Şablondaki {{time}} alanını doldurur. Mesajın gönderildiği anı
          // Türkiye biçiminde (gün.ay.yıl saat:dakika:saniye) yazdırır.
          time: new Date().toLocaleString('tr-TR'),
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );

      // Gönderim başarılı: teşekkür ekranını göster ve formu temizle
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Proje Teklifi',
        message: '',
      });
    } catch (error) {
      // Gönderim başarısız: formu ve yazılan mesajı koru, sadece hata bildir
      console.error('EmailJS hatası:', error);
      setErrorMessage(
        'Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya doğrudan e-posta ile ulaşın.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Yeni bir mesaj göndermek istediğinde başarı ekranından forma geri dönme
  const handleResetForm = () => {
    setIsSubmitted(false);
    setErrorMessage('');
  };

  return (
    // <section>: İletişim bölümünün ana kapsayıcısı.
    // id="contact": Navbar'daki "İletişim" ve "Bana Ulaşın" linkleri tıklandığında sayfa buraya kaydırılır.
    // bg-slate-50 dark:bg-[#121212]: Aydınlık modda açık gri-beyaz (slate-50), karanlık modda koyu antrasit (#121212)
    <section id="contact" className="py-20 md:py-28 bg-slate-50 dark:bg-[#121212] relative overflow-hidden transition-colors duration-300">

      {/* ARKA PLAN DEKORATİF IŞIMALARI (Glow Effects) */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 -right-24 w-80 h-80 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* İÇERİK KAPSAYICISI (Maksimum genişlik ve ortalama) */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* BÖLÜM NUMARASI: 01 (About) ve 02 (Services)'in devamı olan "03 —" rozeti */}
        <div className="flex items-center justify-end gap-2 mb-6">
          <span className="text-3xl md:text-5xl font-black text-slate-300 dark:text-zinc-700 tracking-tight transition-colors">03</span>
          <span className="w-8 md:w-12 h-[2px] bg-red-500" />
        </div>

        {/* BÖLÜM BAŞLIĞI ALANI */}
        <div className="mb-14">
          <span className="text-red-500 text-sm font-semibold uppercase tracking-widest block mb-2">
            Bana Ulaşın
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3 transition-colors">
            İletişim
            <span className="inline-block w-10 h-1 bg-red-500 rounded-full" />
          </h2>

          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed transition-colors">
            Yeni bir proje fikriniz mi var, staj veya iş fırsatı mı sunmak istiyorsunuz ya da sadece
            teknoloji üzerine sohbet mi etmek istersiniz? Bana aşağıdaki formdan ya da doğrudan iletişim
            kanallarımdan dilediğiniz an ulaşabilirsiniz.
          </p>
        </div>

        {/* ANA IZGARA (GRID): Sol tarafta iletişim bilgileri, sağ tarafta iletişim formu */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* ================================================================= */}
          {/* SOL SÜTUN (5 Kolon): İLETİŞİM BİLGİLERİ, KARTLAR VE SOSYAL MEDYA */}
          {/* ================================================================= */}
          <div className="lg:col-span-5 space-y-6">

            {/* Sol üst tanıtım kartı */}
            <div className="bg-white/90 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-7 relative overflow-hidden backdrop-blur-sm shadow-sm transition-colors">
              {/* Arka planda minik kırmızı ışıma */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                Birlikte Harika Şeyler Üretelim
                <Sparkles size={18} className="text-red-500" />
              </h3>
              <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                Full Stack geliştirme, modern web arayüzleri ve yazılım çözümleri konusunda hevesli,
                yeniliklere açık bir geliştiriciyim. Mesajlarınızı dikkatle inceliyor ve en kısa sürede
                geri dönüş yapıyorum.
              </p>

              {/* 1. KART: E-POSTA KARTI (Tıklanabilir + Tek tıkla Kopyalama Özellikli) */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 hover:border-red-500/40 transition-all duration-300 group mb-3.5 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-500 shrink-0 group-hover:scale-105 transition-transform">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-500">
                        E-posta Adresi
                      </span>
                      <a
                        href="mailto:yazgulufurkan6@gmail.com"
                        className="text-sm font-medium text-slate-800 dark:text-zinc-200 hover:text-red-500 dark:hover:text-red-400 transition-colors truncate block"
                        title="Mail programında aç"
                      >
                        yazgulufurkan6@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Kopyalama butonu */}
                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    className="p-2 rounded-lg bg-white dark:bg-zinc-800/80 hover:bg-red-600 hover:text-white text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-700/60 transition-all duration-200 shrink-0 flex items-center gap-1.5 text-xs shadow-xs"
                    aria-label="E-posta adresini panoya kopyala"
                    title="Adresi kopyala"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={14} className="text-emerald-500 dark:text-emerald-400" />
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">Kopyalandı!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span className="text-[11px] hidden sm:inline">Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 2. KART: KONUM BİLGİSİ */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 hover:border-red-500/40 transition-all duration-300 group mb-3.5 shadow-sm">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-500 shrink-0 group-hover:scale-105 transition-transform">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-500">
                      Konum
                    </span>
                    <span className="text-sm font-medium text-slate-800 dark:text-zinc-200 block">
                      Sivas / İstanbul, Türkiye
                    </span>
                    <span className="text-xs text-slate-500 dark:text-zinc-500 block">
                      Uzaktan (Remote) veya Hibrit çalışmaya uygun
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. KART: MÜSAİTLİK VE YANIT SÜRESİ */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 hover:border-red-500/40 transition-all duration-300 group shadow-sm">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-500 shrink-0 group-hover:scale-105 transition-transform">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-500">
                        Durum & Yanıt
                      </span>
                      {/* Yeşil canlı ışık noktası */}
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Aktif
                      </span>
                    </div>
                    <span className="text-sm font-medium text-slate-800 dark:text-zinc-200 block">
                      Staj & Freelance Projelere Açık
                    </span>
                    <span className="text-xs text-slate-500 dark:text-zinc-500 block">
                      Ortalama dönüş süresi: 24 saat içinde
                    </span>
                  </div>
                </div>
              </div>

              {/* SOSYAL MEDYA KISAYOLLARI */}
              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-zinc-800">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-3">
                  Sosyal Ağlar & Bağlantılar
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/FurkanYazgulu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800/70 border border-slate-200 dark:border-zinc-700/60 text-slate-700 dark:text-zinc-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 shadow-xs"
                    aria-label="GitHub Profilini İncele"
                  >
                    <GithubIcon />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800/70 border border-slate-200 dark:border-zinc-700/60 text-slate-700 dark:text-zinc-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 shadow-xs"
                    aria-label="LinkedIn Profilini İncele"
                  >
                    <LinkedinIcon />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800/70 border border-slate-200 dark:border-zinc-700/60 text-slate-700 dark:text-zinc-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 shadow-xs"
                    aria-label="Twitter / X Profilini İncele"
                  >
                    <TwitterIcon />
                  </a>
                  <a
                    href="mailto:yazgulufurkan6@gmail.com"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800/70 border border-slate-200 dark:border-zinc-700/60 text-slate-700 dark:text-zinc-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 shadow-xs"
                    aria-label="E-posta Gönder"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* ================================================================= */}
          {/* SAĞ SÜTUN (7 Kolon): ETKİLEŞİMLİ VE DOĞRULAMALI İLETİŞİM FORMU   */}
          {/* ================================================================= */}
          <div className="lg:col-span-7">
            <div className="bg-white/90 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-9 relative overflow-hidden backdrop-blur-sm shadow-xl transition-colors">

              {/* Formun üst köşesinde hafif kırmızı parlama */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />

              {/* DURUM A: Mesaj EmailJS ile başarıyla gönderildiğinde gösterilecek tebrik ekranı */}
              {isSubmitted ? (
                <div className="py-12 px-4 text-center flex flex-col items-center animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 text-emerald-500 dark:text-emerald-400 flex items-center justify-center mb-5 shadow-lg shadow-emerald-500/10">
                    <CheckCircle2 size={36} className="text-emerald-500 dark:text-emerald-400 animate-bounce" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    Mesajınız Başarıyla İletildi!
                  </h3>
                  <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
                    İletişime geçtiğiniz için teşekkür ederim. Gönderdiğiniz mesajı aldım ve en kısa sürede
                    e-posta adresiniz üzerinden sizinle irtibata geçeceğim.
                  </p>
                  <button
                    onClick={handleResetForm}
                    type="button"
                    className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-800 dark:text-white font-medium text-sm border border-slate-200 dark:border-zinc-700 transition-all duration-200"
                  >
                    Yeni Bir Mesaj Gönder
                  </button>
                </div>
              ) : (
                /* DURUM B: Normal İletişim Formu */
                <form onSubmit={handleSubmit} noValidate className="space-y-5 relative z-10">

                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                      Mesaj Gönderin
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                    </h3>
                    <p className="text-slate-600 dark:text-zinc-400 text-xs sm:text-sm">
                      Aşağıdaki formu doldurarak doğrudan bana mesaj iletebilirsiniz.
                    </p>
                  </div>

                  {/* Varsa Hata Bildirim Kutusu (doğrulama hataları ve EmailJS gönderim hataları burada gösterilir) */}
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-300 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                      <span className="text-red-500 font-bold shrink-0">!</span>
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* 1. SATIR: İsim ve E-posta */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    {/* AD SOYAD */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-400 mb-1.5 flex items-center gap-1.5"
                      >
                        <User size={13} className="text-red-400" />
                        Adınız & Soyadınız <span className="text-red-500">*</span>
                      </label>
                      {/* name="name": EmailJS şablonundaki {{name}} değişkeniyle eşleşir */}
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Örn: Ahmet Yılmaz"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-200 shadow-xs"
                        required
                      />
                    </div>

                    {/* E-POSTA */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-400 mb-1.5 flex items-center gap-1.5"
                      >
                        <AtSign size={13} className="text-red-400" />
                        E-posta Adresiniz <span className="text-red-500">*</span>
                      </label>
                      {/* name="email": EmailJS şablonundaki {{email}} değişkeniyle eşleşir (Reply To alanında da kullanılır) */}
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Örn: ahmet@sirket.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-200 shadow-xs"
                        required
                      />
                    </div>

                  </div>

                  {/* 2. SATIR: HIZLI KONU SEÇİMİ (CHIPS / BUTTONS) */}
                  {/* Seçilen konu formData.subject içinde tutulur ve EmailJS şablonundaki {{subject}} değişkenine gider */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-400 mb-2 flex items-center gap-1.5">
                      <MessageSquare size={13} className="text-red-400" />
                      Konu Başlığı
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {quickSubjects.map((sub) => {
                        const isSelected = formData.subject === sub;
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, subject: sub }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${isSelected
                                ? 'bg-red-600 text-white shadow-md shadow-red-600/30 border border-red-500'
                                : 'bg-slate-100 dark:bg-zinc-800/60 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700/60'
                              }`}
                          >
                            {sub}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. SATIR: MESAJ METNİ (TEXTAREA) */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-400 mb-1.5"
                    >
                      Mesajınız <span className="text-red-500">*</span>
                    </label>
                    {/* name="message": EmailJS şablonundaki {{message}} değişkeniyle eşleşir */}
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Projenizden, iş teklifinizden veya iletmek istediğiniz detaylardan bahsedin..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-200 resize-none leading-relaxed shadow-xs"
                      required
                    />
                  </div>

                  {/* 4. SATIR: GÖNDER BUTONU & BİLGİLENDİRME */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 dark:text-zinc-500 order-2 sm:order-1 text-center sm:text-left">
                      * İletişim bilgileriniz gizli tutulur, 3. şahıslarla paylaşılmaz.
                    </p>

                    {/* disabled={isSubmitting}: EmailJS isteği sürerken butona tekrar basılıp mesajın
                        birden fazla kez gönderilmesini engeller */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-7 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed order-1 sm:order-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Gönderiliyor...</span>
                        </>
                      ) : (
                        <>
                          <span>Mesajı Gönder</span>
                          <Send size={16} className="transform group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

// Bu bileşeni App.jsx içinde kullanabilmek için dışarı aktarıyoruz
export default Contact;