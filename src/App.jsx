import React from 'react';

// Daha önce ayrı ayrı dosyalarda hazırladığımız bileşenleri buraya içeri alıyoruz.
// Her biri kendi klasöründeki (./components/) kendi .jsx dosyasından geliyor.
// Bunu bir yapbozun parçalarını bir araya toplamak gibi düşünebilirsin:
// Navbar, Hero, About, Services, Footer -> her biri ayrı ayrı hazırlandı, burada birleştiriliyor.
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

// App: sitenin en tepesindeki ana bileşen. Diğer tüm bölümleri (Navbar, Hero, About, Services, Contact, Footer)
// belirli bir sırayla bir araya getirip ekrana basan "montaj" fonksiyonu.
function App() {
  return (
    // Bu en dıştaki <div>, tüm sitenin sarmalayıcı kutusu.
    // min-h-screen: içerik az olsa bile bu kutunun yüksekliği en az ekran kadar olsun
    // (böylece footer sayfanın ortasında asılı kalmaz, en altta durur).
    // bg-slate-50 text-zinc-900: Aydınlık (light) modda ferah ve modern gri-beyaz zemin + koyu metin.
    // dark:bg-[#121212] dark:text-white: Karanlık (dark) modda antrasit koyu zemin + beyaz metin.
    // transition-colors duration-300: Aydınlık ve karanlık mod arasında geçerken renklerin yumuşakça değişmesini sağlar.
    // flex flex-col: içindeki bölümleri (Navbar, main, Footer) yukarıdan aşağıya, dikey sırayla dizer.
    // selection:bg-red-600 selection:text-white: kullanıcı fareyle sayfadaki bir metni seçtiğinde
    // (mouse ile sürükleyip işaretlediğinde), o seçili alanın rengini kırmızıya çevirir.
    <div className="min-h-screen bg-slate-50 text-zinc-900 dark:bg-[#121212] dark:text-white flex flex-col selection:bg-red-600 selection:text-white transition-colors duration-300">
      
      {/* 1. Üstte, her zaman görünen menü çubuğu */}
      <Navbar />

      {/* <main>: sayfanın "asıl içerik" kısmını saran, arama motorları ve ekran okuyucular için
          anlamlı (semantik) bir HTML etiketi.
          flex-grow: bu kutunun mümkün olduğunca yer kaplamasını, yani Navbar ve Footer arasındaki
          TÜM boşluğu doldurmasını sağlar. Bu sayede içerik kısa olsa bile Footer sayfanın
          ortasında kalmaz, hep en altta durur. */}
      <main className="flex-grow">
        
        {/* 2. Karşılama (giriş) bölümü: profil fotoğrafı, isim, unvan */}
        <Hero />

        {/* 3. Hakkımda bölümü: biyografi, teknoloji etiketleri, kişisel bilgiler, CV butonu */}
        <About />

        {/* 4. Hizmetler bölümü: 3'lü kart ızgarası */}
        <Services />

        {/* 5. İletişim bölümü: etkileşimli form, iletişim ve konum kartları, kopyalanabilir e-posta */}
        <Contact />

      </main>

      {/* 6. En altta, her sayfada sabit duran alt bilgi (footer) */}
      <Footer />

    </div>
  );
}

// Bu bileşeni dışa açıyoruz ki main.jsx (React'ın uygulamayı ekrana ilk çizdiği dosya)
// bunu import edip sayfaya basabilsin.
export default App;