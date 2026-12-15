import React from 'react';
import BlackHoleBackground from './components/BlackHoleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-black text-zinc-100 flex flex-col selection:bg-white selection:text-black">
      {/* Sabit duran animasyonlu siyah-beyaz kara delik ve yıldız arka planı */}
      <BlackHoleBackground />

      {/* Arka planın üzerinde yer alan tüm sayfa bölümleri */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Üst gezinme menüsü */}
        <Navbar />

        {/* Ana içerik bölümleri sırayla listelenir */}
        <main className="flex-grow">
          <Hero />
          <Services />
          <About />
          <Skills />
          <Contact />
        </main>

        {/* Sayfa alt bilgisi */}
        <Footer />
      </div>
    </div>
  );
}

export default App;

/*
  KOD ÖZETİ (App.jsx):
  - Uygulamanın ana kök (root) bileşenidir; `main.jsx` tarafından doğrudan ekrana çizilir.
  - En dışta `relative min-h-screen bg-black` kapsayıcısı yer alır, böylece içerik az olsa bile sayfa tam ekran yüksekliğini korur.
  - `BlackHoleBackground` bileşeni `fixed inset-0 z-0` ile en arkada sabit durur; tüm içerik ise `relative z-10` katmanında onun üzerinde akar.
  - `main` etiketindeki `flex-grow` sınıfı, orta bölümün boş alanı doldurmasını sağlayarak `Footer` bileşenini her zaman en alta iter.
  - Sayfa bölümleri sırasıyla: Karşılama (`Hero`), Hizmetler (`Services`), Hakkımda (`About`), Geliştirme Süreci (`Skills`) ve İletişim (`Contact`) şeklindedir.
*/
