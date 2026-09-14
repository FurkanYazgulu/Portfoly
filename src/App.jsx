import React from 'react';

/**
 * EĞİTİM NOTU: Bileşenleri (Components) İçe Aktarma (Import):
 * --------------------------------------------------------------------------
 * Tıpkı bir araba fabrikasında motoru, kapıyı ve tekerlekleri ayrı ayrı üretip
 * montaj hattında birleştirdiğimiz gibi;
 * biz de 'Navbar', 'Hero', 'About', 'Services' ve 'Footer' bileşenlerimizi
 * kendi özel dosyalarında hazırladık ve şimdi 'App.jsx' ana montaj hattında birleştiriyoruz!
 */
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Footer from './components/Footer';

/**
 * EĞİTİM NOTU: App Fonksiyonu ve JSX Nedir?
 * --------------------------------------------------------------------------
 * 'App' fonksiyonu sitemizin ana gövdesidir.
 * Döndürdüğü (return ettiği) şey HTML gibi görünse de aslında 'JSX' (JavaScript XML) adını alır.
 * JSX sayesinde HTML'in içine JavaScript mantıkları, döngüler ve değişkenler gömebiliriz.
 */
function App() {
  return (
    /* 
      EĞİTİM NOTU - Kök Kapsayıcı (Root Container):
      - 'min-h-screen': Sayfanın boyu ne olursa olsun ekranın en az %100'ünü kaplasın.
      - 'bg-[#121212]': Kullanıcımızın istediği koyu grimsi siyah arka plan rengi.
      - 'text-white': Varsayılan yazı rengini parlak beyaz yapar.
      - 'flex flex-col': İçindeki bölümleri yukarıdan aşağıya düzenli bir sıra halinde dizer.
      - 'selection:bg-red-600 selection:text-white': Fareyle sayfadaki herhangi bir yazıyı 
        seçtiğinizde (mavi yerine) canlı kırmızı renkle vurgular! (İnanılmaz havalı bir detay).
    */
    <div className="min-h-screen bg-[#121212] text-white flex flex-col selection:bg-red-600 selection:text-white">
      
      {/* 1. BÖLÜM: Üst Gezinme Menüsü (Sticky Navbar) */}
      <Navbar />

      {/* 
        ANA İÇERİK ALANI (<main>):
        Arama motorlarına (Google) ve tarayıcıya "Sitemin asıl gövdesi burasıdır" der.
        'flex-grow': Eğer içerik kısa kalsa bile footer'ı en aşağıya iter, sayfanın kopuk durmasını engeller.
      */}
      <main className="flex-grow">
        
        {/* 2. BÖLÜM: Karşılama Alanı (Hero - Dağ manzarası, yuvarlak profil, Razan Smith başlığı) */}
        <Hero />

        {/* 3. BÖLÜM: Hakkımda (About Me - Dikey fotoğraf, Discover başlığı, bilgi ızgarası, Download CV butonu) */}
        <About />

        {/* 4. BÖLÜM: Hizmetler (My Services - 3'lü kırmızı çerçeveli kart ızgarası) */}
        <Services />

      </main>

      {/* 5. BÖLÜM: Sayfa Sonu (Footer - Sosyal linkler, telif hakkı ve yukarı çık butonu) */}
      <Footer />

    </div>
  );
}

// Bu ana bileşeni 'main.jsx' dosyasında ekrana çizdirmek için dışa aktarıyoruz (export)
export default App;
