import React, { useState } from 'react';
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

  // Menüde yer alacak linklerin listesi (Bunu bir dizi/array olarak tutmak kod tekrarını önler)
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Resume', href: '#resume' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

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
        <a href="#home" className="flex items-center gap-1 group">
          {/* 
            Kullanıcımızın kuralı: Görseldeki turuncu yerine canlı KIRMIZI vurgu!
            Logo'daki "Y" harfini kırmızı yapıyoruz, diğer harfler beyaz kalıyor.
          */}
          <span className="text-2xl md:text-3xl font-black text-red-500 tracking-tight transition-transform duration-300 group-hover:scale-110">
            Y
          </span>
          <span className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            azgülü
          </span>
        </a>

        {/* ORTA: MASAÜSTÜ LİNKLERİ (Büyük ekranlarda görünür, mobilde gizlenir) */}
        {/* 'hidden md:flex': Ekrana telefondan bakılıyorsa gizle (hidden), bilgisayardaysa (md) yan yana göster (flex) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              /* 
                - 'text-zinc-300': Normal dururken açık gri renk.
                - 'hover:text-red-500': Fare üstüne gelince kırmızıya dönüş.
                - 'transition-colors': Rengin sertçe değil, yumuşakça değişmesini sağlar.
              */
              className="text-sm font-medium text-zinc-300 hover:text-red-500 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* SAĞ: "CONTACT ME" BUTONU (Masaüstü) */}
        <div className="hidden md:block">
          <a
            href="#contact"
            /* 
              - 'border border-red-500': Kırmızı ince kenarlık.
              - 'text-zinc-100': Beyaz yazı.
              - 'hover:bg-red-600 hover:text-white': Fare üstüne gelince butonun içi kırmızı dolar.
              - 'rounded-md': Köşeleri hafifçe yuvarlar.
              - 'active:scale-95': Butona tıklandığı an hafifçe basılma hissi verir.
            */
            className="border border-red-500 text-zinc-100 hover:bg-red-600 hover:border-red-600 px-5 py-2 rounded-md text-sm font-semibold transition-all duration-300 active:scale-95 shadow-sm hover:shadow-red-500/20"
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
        <div className="md:hidden bg-[#18181b] border-b border-zinc-800 px-6 py-4 space-y-4 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)} // Linke tıklanınca menüyü otomatik kapat
              className="block text-base font-medium text-zinc-300 hover:text-red-500 py-2 border-b border-zinc-800/50 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-center w-full border border-red-500 text-white bg-red-600/10 hover:bg-red-600 py-2.5 rounded-md font-semibold text-sm transition-all"
          >
            Bana Ulaşın
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
