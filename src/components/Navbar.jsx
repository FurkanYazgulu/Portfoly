import React, { useState, useEffect } from 'react';
// Mobil menüde ve tema geçişinde kullanılacak ikonları alıyoruz
import { Menu, X, Sun, Moon } from 'lucide-react';
// Hazırladığımız tema kancasını (useTheme) içeri alıyoruz
import { useTheme } from '../context/ThemeContext';

// Navbar: sitenin en üstünde sabit duran, sayfanın bölümlerine hızlıca gitmeyi sağlayan menü çubuğu
const Navbar = () => {
  // Tema durumuna (isDark) ve temayı değiştiren fonksiyona (toggleTheme) erişiyoruz
  const { toggleTheme, isDark } = useTheme();

  // useState: React'ın "hafıza" mekanizması. Bir değer tanımlarsın, o değer değiştiğinde
  // React ekranı otomatik olarak günceller (sen elle DOM'a dokunmazsın).
  // Buradaki "isMobileMenuOpen" değişkeni, mobil menünün açık mı kapalı mı olduğunu tutar.
  // Başlangıç değeri false (kapalı). "setIsMobileMenuOpen" ise bu değeri değiştirmemizi sağlayan fonksiyon.
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // "activeSection": kullanıcının sayfada o an hangi bölümde olduğunu tutan hafıza.
  // Bu bilgiye göre menüdeki ilgili link kırmızı renkte / kalın gösteriliyor.
  // Başlangıçta 'home' olarak ayarlanmış (sayfa ilk açıldığında en üstte olduğumuz varsayımıyla).
  const [activeSection, setActiveSection] = useState('home');

  // Menüde görünecek aktif linklerin listesi.
  // Kullanıcımızın isteği doğrultusunda sitede bölümü bulunmayan "Özgeçmiş", "Portfolyo" ve "Blog" kaldırıldı;
  // sadece gerçek bölümler (Anasayfa, Hakkımda, Hizmetler, İletişim) listeleniyor.
  const navLinks = [
    { name: 'Anasayfa', href: '#home' },
    { name: 'Hakkımda', href: '#about' },
    { name: 'Hizmetler', href: '#services' },
    { name: 'İletişim', href: '#contact' },
  ];

  // useEffect: bileşen ekrana ilk çizildiğinde (ve gerektiğinde tekrar) çalışan bir fonksiyondur.
  // Burada, kullanıcı sayfayı kaydırdıkça (scroll) hangi bölümde olduğunu tespit edip
  // menüdeki aktif linki güncellemek için kullanılıyor. Buna genelde "scroll spy" (kaydırma takipçisi) denir.
  useEffect(() => {
    // Bu fonksiyon, kullanıcı her scroll yaptığında (fare tekerleği, kaydırma çubuğu vs.) çalışacak
    const handleScroll = () => {
      const scrollPosition = window.scrollY;        // sayfanın şu an ne kadar aşağı kaydığı (piksel)
      const windowHeight = window.innerHeight;       // görünen ekranın yüksekliği
      const documentHeight = document.documentElement.scrollHeight; // sayfanın toplam yüksekliği (en baştan en sona)

      // DURUM 1: Kullanıcı sayfanın en altına yakınsa (footer/iletişim bölümü)
      // scrollPosition + windowHeight >= documentHeight - 60 -> "sayfanın sonuna 60px veya daha az kaldıysa"
      if (scrollPosition + windowHeight >= documentHeight - 60) {
        setActiveSection('contact');
        return; // fonksiyondan çık, aşağıdaki kodları çalıştırma
      }

      // DURUM 2: Kullanıcı sayfanın en tepesindeyse (henüz 100px bile inmemişse) direkt anasayfa aktif
      if (scrollPosition < 100) {
        setActiveSection('home');
        return;
      }

      // DURUM 3: Diğer tüm bölümler için tek tek kontrol ediyoruz.
      // navLinks listesindeki her "#home", "#about" gibi href'in başındaki # işaretini silip
      // sadece "home", "about" gibi saf id'leri elde ediyoruz.
      const sectionIds = navLinks.map((link) => link.href.replace('#', ''));

      // Her bölüm id'si için, o bölümün ekranda şu an nerede olduğuna bakıyoruz
      for (const id of sectionIds) {
        const element = document.getElementById(id); // sayfada o id'ye sahip HTML elemanını bul
        if (element) {
          // getBoundingClientRect(): elemanın ekranın üst kenarına göre şu anki konumunu (piksel) verir
          const rect = element.getBoundingClientRect();

          // Eğer bölümün üstü ekranın üst kenarından en fazla 200px aşağıdaysa
          // VE bölümün altı henüz ekranın üst kenarının üstüne geçmemişse (yani hâlâ görünürse),
          // bu bölümü "aktif" say
          if (rect.top <= 200 && rect.bottom >= 150) {
            setActiveSection(id);
            break; // bulduktan sonra döngüyü durdur, diğer bölümleri kontrol etmeye gerek yok
          }
        }
      }
    };

    // Tarayıcıya "scroll olayını dinle, her kaydırmada handleScroll fonksiyonunu çalıştır" diyoruz.
    // { passive: true }: tarayıcıya bu dinleyicinin kaydırmayı engellemeyeceğini söyler, performansı artırır.
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Sayfa ilk açıldığında, kullanıcı henüz hiç kaydırmamış olsa bile mevcut durumu bir kere kontrol et
    handleScroll();

    // useEffect'in "temizlik" (cleanup) fonksiyonu: bileşen sayfadan kaldırılırsa (örn. başka sayfaya geçilirse)
    // scroll dinleyicisini kaldırıyoruz. Aksi halde artık var olmayan bir bileşen için dinleme devam eder
    // ve bu "hafıza sızıntısı" (memory leak) denen bir performans sorununa yol açar.
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // sondaki boş dizi []: bu useEffect'in SADECE bileşen ilk çizildiğinde bir kere çalışmasını sağlar

  // Menüdeki bir linke tıklanınca çalışacak fonksiyon.
  // Amaç: tarayıcının normal "anında zıplama" davranışı yerine yumuşak (smooth) kaydırma yapmak.
  const handleNavClick = (e, href) => {
    e.preventDefault(); // linkin normal (anında zıplayan) davranışını durdur
    const targetId = href.replace('#', ''); // "#about" -> "about"
    const targetElement = document.getElementById(targetId); // o id'ye sahip elemanı bul

    if (targetElement) {
      // Bulunan elemana yumuşak bir şekilde kaydır
      targetElement.scrollIntoView({ behavior: 'smooth' });
      // Tıklanan linki hemen aktif olarak işaretle (scroll bitmesini beklemeden, anında tepki hissi versin diye)
      setActiveSection(targetId);
    }

    // Eğer mobil menü açıksa, bir linke tıklanınca menüyü otomatik kapat
    setIsMobileMenuOpen(false);
  };

  return (
    // <header>: sayfanın en üst kısmını temsil eden semantik HTML etiketi
    // sticky top-0: sayfa aşağı kaydırılsa bile bu menü ekranın en tepesine yapışık kalır
    // z-50: diğer tüm elemanların ÜSTÜNDE görünmesini sağlar (yüksek katman sırası)
    // bg-white/85 dark:bg-[#121212]/90: aydınlık modda hafif buzlu beyaz, karanlık modda %90 opak koyu zemin
    // backdrop-blur-md: menünün arkasından kayan içerik buzlu cam gibi bulanık görünür
    // border-b border-slate-200/80 dark:border-zinc-800: moduna göre ince, zarif ayraç çizgisi
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-[#121212]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-zinc-800 transition-colors duration-300">

      {/* İçeriği ortalayan ve Logo / Linkler / Buton'u aynı satırda dağıtan kapsayıcı.
          flex items-center justify-between: 3 grubu (sol-orta-sağ) yatayda dizer ve aralarına eşit boşluk koyar. */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* SOL: LOGO */}
        {/* Tıklandığında Hero bölümüne (#home) yumuşakça kaydırır */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-1 group"
        >
          {/* Logo yazısı: "group-hover:scale-110" sayesinde üzerine gelince hafifçe büyür */}
          <span className="text-2xl md:text-3xl font-black text-red-500 tracking-tight transition-transform duration-300 group-hover:scale-110">
            Furkan Yazgülü
          </span>
        </a>

        {/* ORTA: MASAÜSTÜ MENÜ LİNKLERİ */}
        {/* hidden md:flex: mobilde tamamen gizli, tablet/masaüstünde ("md" ve üstü) yan yana görünür */}
        <nav className="hidden md:flex items-center space-x-8">
          {/* navLinks dizisindeki HER link için bir <a> etiketi üretiyoruz */}
          {navLinks.map((link) => {
            // Bu linkin ait olduğu bölüm, şu an aktif olan bölümle aynı mı? (true/false)
            const isActive = activeSection === link.href.replace('#', '');

            return (
              <a
                key={link.name} // listedeki her elemanı ayırt etmek için React'ın istediği benzersiz kimlik
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                // Şablon metin (template literal) ile:
                // isActive true ise kırmızı+kalın, değilse açık modda koyu gri, karanlık modda açık gri
                className={`relative py-1 text-sm transition-all duration-300 ${isActive
                  ? 'text-red-500 font-bold'
                  : 'text-zinc-600 hover:text-red-500 dark:text-zinc-300 dark:hover:text-red-400 font-medium'
                  }`}
              >
                {link.name}

                {/* Bu link aktifse, altına parlayan kırmızı bir çizgi ekleniyor. */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)] transition-all duration-300" />
                )}
              </a>
            );
          })}
        </nav>

        {/* SAĞ: AYDINLIK / KARANLIK MOD BUTONU & "Bana Ulaşın" BUTONU */}
        <div className="hidden md:flex items-center gap-3.5">
          
          {/* TEMA DEĞİŞTİRME BUTONU (Light / Dark Mode Toggle) */}
          {/* Tıklandığında toggleTheme() çalışır ve <html> etiketine 'dark' sınıfı ekler veya çıkarır */}
          <button
            onClick={toggleTheme}
            type="button"
            aria-label={isDark ? "Aydınlık moda geç" : "Karanlık moda geç"}
            title={isDark ? "Aydınlık Moda Geç" : "Karanlık Moda Geç"}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 transition-all duration-300 group shadow-sm flex items-center justify-center cursor-pointer"
          >
            {isDark ? (
              // Karanlık moddaysa: Güneş ikonu (Aydınlığa geçmek için)
              <Sun size={18} className="text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              // Aydınlık moddaysa: Ay ikonu (Karanlığa geçmek için)
              <Moon size={18} className="text-zinc-700 group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          {/* "Bana Ulaşın" BUTONU */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            // activeSection 'contact' ise buton dolu kırmızı, değilse kırmızı çerçeveli görünür
            className={`px-5 py-2 rounded-md text-sm font-semibold transition-all duration-300 active:scale-95 ${activeSection === 'contact'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 border border-red-600'
              : 'border border-red-500 text-zinc-800 dark:text-zinc-100 hover:bg-red-600 hover:border-red-600 hover:text-white shadow-sm hover:shadow-red-500/20'
              }`}
          >
            Bana Ulaşın
          </a>
        </div>

        {/* MOBİL: Hamburger & Hızlı Tema Butonları */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobilde de doğrudan başlıkta hızlı tema değiştirme butonu */}
          <button
            onClick={toggleTheme}
            type="button"
            aria-label={isDark ? "Aydınlık moda geç" : "Karanlık moda geç"}
            className="p-2 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
          >
            {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-zinc-700" />}
          </button>

          {/* Hamburger menü butonu (sadece telefon ekranında görünür, "md:hidden" ile masaüstünde gizlenir) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} // tıklanınca menüyü aç/kapat
            className="text-zinc-700 dark:text-zinc-300 hover:text-red-500 p-2 focus:outline-none transition-colors"
            aria-label="Menüyü Aç/Kapat" // ekran okuyucular için açıklama
          >
            {/* Menü açık mı kapalı mı olduğuna göre farklı ikon göster: açıksa "X", kapalıysa 3 çizgi (Menu) */}
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBİL AÇILIR MENÜ:
          isMobileMenuOpen && (...) -> sadece isMobileMenuOpen true iken bu bölüm ekrana basılır. */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-[#18181b]/95 backdrop-blur-md border-b border-slate-200 dark:border-zinc-800 px-6 py-4 space-y-2 animate-fadeIn shadow-2xl transition-colors duration-300">
          {/* navLinks listesi döngüsü */}
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                // Mobilde aktif link: solunda kalın kırmızı çizgi + hafif kırmızı arka plan + kırmızı kalın yazı
                className={`block text-base py-2.5 px-3 rounded-md transition-all duration-200 border-b border-slate-100 dark:border-zinc-800/50 ${isActive
                  ? 'text-red-500 font-bold bg-red-500/10 border-l-4 border-l-red-500 pl-4'
                  : 'text-zinc-700 dark:text-zinc-300 hover:text-red-500 font-medium'
                  }`}
              >
                {link.name}
              </a>
            );
          })}

          {/* Mobilde Tema Değiştirme Satırı */}
          <div className="pt-2 pb-1 border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between px-3">
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Görünüm Teması:
            </span>
            <button
              onClick={toggleTheme}
              type="button"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 transition-colors"
            >
              {isDark ? (
                <>
                  <Sun size={15} className="text-amber-400" />
                  <span>Karanlık Mod</span>
                </>
              ) : (
                <>
                  <Moon size={15} className="text-zinc-700" />
                  <span>Aydınlık Mod</span>
                </>
              )}
            </button>
          </div>

          {/* Mobil menünün en altındaki "Bana Ulaşın" butonu */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className={`block text-center w-full py-2.5 rounded-md font-semibold text-sm transition-all mt-3 ${activeSection === 'contact'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'border border-red-500 text-red-600 dark:text-white bg-red-600/10 hover:bg-red-600 hover:text-white'
              }`}
          >
            Bana Ulaşın
          </a>
        </div>
      )}
    </header>
  );
};

// Bu bileşeni başka dosyalarda kullanabilmek için dışarı açıyoruz
export default Navbar;