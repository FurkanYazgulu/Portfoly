import React, { useState, useEffect } from 'react';
// Lucide React kütüphanesinden mobil menü için 'Menu' (hamburger) ve 'X' (kapat) ikonlarını alıyoruz
import { Menu, X } from 'lucide-react';

/**
 * EĞİTİM NOTU: React Bileşeni (Component) Nedir?
 * --------------------------------------------------------------------------
 * React'te sayfalar dev bir tek parça kod yerine, Lego parçaları gibi küçük
 * parçalara (bileşenlere) bölünür. 'Navbar' sitemizin en üstündeki menü parçasıdır.
 * 'export default' diyerek bu parçayı başka dosyalarda (örn. App.jsx) kullanıma açarız.
 */
const Navbar = () => {
  // useState: React'in hafızasıdır! 
  // 'isMobileMenuOpen' adında bir değişken tanımlıyoruz. 
  // Başlangıçta false (yani mobil menü kapalı). 
  // Butona basıldığında bunu true yaparak menüyü açacağız.
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /**
   * EĞİTİM NOTU: Aktif Bölüm Takibi (Active Section State)
   * --------------------------------------------------------------------------
   * Sayfada kullanıcının o an hangi bölümde (Home, About, Services, Contact)
   * olduğunu hafızada tutmak için 'activeSection' state'ini kullanıyoruz.
   * Sayfa ilk açıldığında varsayılan olarak 'home' (karşılama ekranı) aktiftir.
   */
  const [activeSection, setActiveSection] = useState('anasayfa');

  // Menüde yer alacak linklerin listesi (Bunu bir dizi/array olarak tutmak kod tekrarını önler)
  const navLinks = [
    { name: 'Anasayfa', href: '#home' },
    { name: 'Hakkımda', href: '#about' },
    { name: 'Hizmetler', href: '#services' },
    { name: 'Özgeçmiş', href: '#resume' },
    { name: 'Portfolyo', href: '#portfolio' },
    { name: 'Blog', href: '#blog' },
    { name: 'İletişim', href: '#contact' },
  ];

  /**
   * EĞİTİM NOTU: Scroll Spy (Kaydırma Dedektifi) ve useEffect
   * --------------------------------------------------------------------------
   * 'useEffect', bileşen ekrana çizildikten sonra tarayıcı olaylarını (window scroll vb.)
   * dinlemek için kullanılır.
   * 
   * Bu kod parçası sayfa kaydırıldıkça çalışır ve şu adımları izler:
   * 1. Sayfa en aşağıya indi mi? (Footer/Contact bölümü kısa olabileceği için kritik kuraldır!)
   * 2. Sayfa en tepede mi? (Doğrudan 'home' bölümünü aktif yapar)
   * 3. Diğer bölümler için: Hangi bölüm ekranın üst kısmındaysa (viewport) onun ID'sini bulur.
   * 4. 'setActiveSection' ile aktif olan linki günceller.
   */
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // 1. ÖZEL DURUM: Kullanıcı sayfanın en dibine ulaştıysa (Footer / İletişim)
      // Sayfa sonuna 60 piksel kala doğrudan 'contact' linkini aktif yapıyoruz.
      if (scrollPosition + windowHeight >= documentHeight - 60) {
        setActiveSection('iletişim');
        return;
      }

      // 2. ÖZEL DURUM: Kullanıcı sayfanın en tepesindeyse (Hero)
      if (scrollPosition < 100) {
        setActiveSection('anasayfa');
        return;
      }

      // 3. Sitede gerçekten var olan bölümlerin kimliklerini (ID) alıyoruz
      const sectionIds = navLinks.map((link) => link.href.replace('#', ''));

      // Ekrandaki görünürlüğü ölçmek için bölümleri tarıyoruz
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          // getBoundingClientRect: Elemanın ekrandaki güncel piksel konumunu verir
          const rect = element.getBoundingClientRect();

          // Eğer bölümün üst kısmı ekranın üstünden itibaren 200 piksel altındaysa
          // ve alt kısmı da henüz ekranın üstünden kaybolmadıysa bu bölüm aktiftir!
          if (rect.top <= 200 && rect.bottom >= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    // Tarayıcının scroll hareketini dinlemeye başlıyoruz (passive: true tarayıcı performansını artırır)
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Sayfa ilk yüklendiğinde de mevcut pozisyonu hemen kontrol et
    handleScroll();

    // TEMİZLİK (Cleanup) FONKSİYONU:
    // Bileşen sayfadan kaldırılırsa hafıza sızıntısını (memory leak) önlemek için dinleyiciyi kaldırırız.
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  /**
   * EĞİTİM NOTU: Menü Linkine Tıklandığında Ne Olur? (Smooth Scroll)
   * --------------------------------------------------------------------------
   * Linke tıklandığında sayfanın küt diye atlaması yerine o bölüme yağ gibi akmasını
   * (smooth scroll) sağlar ve hemen ilgili menüyü kırmızıyla parlatır.
   */
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // Hedef bölüme yumuşak geçiş yap
      targetElement.scrollIntoView({ behavior: 'smooth' });
      // Tıklanan bölümü hemen aktif olarak işaretle
      setActiveSection(targetId);
    }

    // Mobil menü açıksa tıklandıktan sonra kapat
    setIsMobileMenuOpen(false);
  };

  return (
    /* 
      EĞİTİM NOTU - Tailwind Sınıfları Açıklaması:
      - 'sticky top-0': Sayfa aşağı kaysa bile menüyü ekranın en tepesine yapıştırır.
      - 'z-50': Menünün diğer tüm resimlerin/yazıların ÜSTÜNDE görünmesini sağlar (katman sırası).
      - 'bg-[#121212]/90': Arka planı koyu grimsi siyah yapar ve %90 şeffaflık verir.
      - 'backdrop-blur-md': Menünün arkasından geçen yazıları/resimleri buzlu cam gibi bulanıklaştırır.
      - 'border-b border-zinc-800': Menünün altına çok ince, zarif koyu gri bir çizgi çeker.
    */
    <header className="sticky top-0 z-50 bg-[#121212]/90 backdrop-blur-md border-b border-zinc-800 transition-all">
      {/* 
        - 'max-w-7xl mx-auto': İçeriğin dev ekranlarda aşırı yayılmasını engeller, ortalar.
        - 'flex items-center justify-between': Sol (Logo), Orta (Linkler) ve Sağ (Buton) elemanlarını 
          aynı satırda yan yana dizer ve aralarını eşit açar.
        - 'px-6 py-4': İç boşluklar (sağ-sol 24px, üst-alt 16px).
      */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* SOL: LOGO BÖLÜMÜ */}
        <a
          href="#anasayfa"
          onClick={(e) => handleNavClick(e, '#anasayfa')}
          className="flex items-center gap-1 group"
        >
          {/* 
            Kullanıcımızın kuralı: Görseldeki turuncu yerine canlı KIRMIZI vurgu!
            Logo'daki "Y" harfini kırmızı yapıyoruz, diğer harfler beyaz kalıyor.
          */}
          <span className="text-2xl md:text-3xl font-black text-red-500 tracking-tight transition-transform duration-300 group-hover:scale-105">
            Furkan Yazgülü
          </span>

        </a>

        {/* ORTA: MASAÜSTÜ LİNKLERİ (Büyük ekranlarda görünür, mobilde gizlenir) */}
        {/* 'hidden md:flex': Ekrana telefondan bakılıyorsa gizle (hidden), bilgisayardaysa (md) yan yana göster (flex) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            // Bu link şu anda kullanıcının baktığı bölüme mi ait?
            const isActive = activeSection === link.href.replace('#', '');

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                /* 
                  EĞİTİM NOTU - Aktif Menü Vurgulama:
                  - 'isActive' ise: 'text-red-500 font-bold' ile metin canlı kırmızı ve kalın olur.
                  - Değilse: 'text-zinc-300 hover:text-red-400 font-medium' ile açık gri ve üzerine gelince hafif kırmızı olur.
                  - 'relative': Altına koyacağımız kırmızı ışıltılı gösterge çizgisi için referans noktasıdır.
                */
                className={`relative py-1 text-sm transition-all duration-300 ${isActive
                  ? 'text-red-500 font-bold'
                  : 'text-zinc-300 hover:text-red-400 font-medium'
                  }`}
              >
                {link.name}

                {/* 
                  AKTİF LİNK GÖSTERGESİ (Kırmızı Işıltılı Alt Çizgi):
                  Kullanıcı o bölümde olduğunda linkin altına parlayan kırmızı bir çizgi ekler.
                */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)] transition-all duration-300" />
                )}
              </a>
            );
          })}
        </nav>

        {/* SAĞ: "CONTACT ME" BUTONU (Masaüstü) */}
        <div className="hidden md:block">
          <a
            href="#iletişim"
            onClick={(e) => handleNavClick(e, '#iletişim')}
            /* 
              EĞİTİM NOTU: Butonun Aktiflik Durumu
              - Eğer kullanıcı 'contact' bölümündeyse butonun içi kırmızı dolar ve hafif parlar.
              - Başka bir yerdeyse ince kırmızı kenarlıklı ve üzerine gelince dolan zarif haline geçer.
            */
            className={`px-5 py-2 rounded-md text-sm font-semibold transition-all duration-300 active:scale-95 ${activeSection === 'iletişim'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 border border-red-600'
              : 'border border-red-500 text-zinc-100 hover:bg-red-600 hover:border-red-600 shadow-sm hover:shadow-red-500/20'
              }`}
          >
            Bana Ulaşın
          </a>
        </div>

        {/* MOBİL: Hamburger Menü Butonu (Sadece küçük ekranlarda görünür) */}
        {/* 'md:hidden': Bilgisayarda bu butonu gizle, telefonda göster */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-zinc-300 hover:text-red-500 p-2 focus:outline-none transition-colors"
          aria-label="Menüyü Aç/Kapat"
        >
          {/* Menü açıksa 'X' ikonu, kapalıysa 3 çizgili hamburger 'Menu' ikonu göster */}
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBİL AÇILIR MENÜ (Kullanıcı hamburger ikonuna tıklayınca açılır) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#18181b] border-b border-zinc-800 px-6 py-4 space-y-2 animate-fadeIn">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                /* 
                  EĞİTİM NOTU - Mobilde Aktif Bölüm Tasarımı:
                  - Aktif olan seçeneğin soluna kırmızı kalın bir çizgi ('border-l-4 border-l-red-500')
                  - Arka planına hafif kırmızı transparan ışıma ('bg-red-500/10')
                  - Yazısına canlı kırmızı ('text-red-500 font-bold') vererek mobilde de net fark edilmesini sağlarız.
                */
                className={`block text-base py-2.5 px-3 rounded-md transition-all duration-200 border-b border-zinc-800/50 ${isActive
                  ? 'text-red-500 font-bold bg-red-500/10 border-l-4 border-l-red-500 pl-4'
                  : 'text-zinc-300 hover:text-red-400 font-medium'
                  }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className={`block text-center w-full py-2.5 rounded-md font-semibold text-sm transition-all mt-3 ${activeSection === 'contact'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'border border-red-500 text-white bg-red-600/10 hover:bg-red-600'
              }`}
          >
            Bana Ulaşın
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
