import React from 'react';
// Kullanıcımızın istediği kural: Profil resmini assets klasöründen bu isimle dahil ediyoruz
import profilePic from '../assets/benim-fotografim.jpg';
// Dağ manzarası arka plan görselimiz
import heroBg from '../assets/hero-bg.jpg';
// Aşağı kaydırma ikonu için Lucide kütüphanesinden ArrowDown çağırıyoruz
import { ArrowDown } from 'lucide-react';

/**
 * EĞİTİM NOTU: Hero (Karşılama Ekranı) Nedir?
 * --------------------------------------------------------------------------
 * Web tasarım dünyasında "Hero", bir web sitesine girildiğinde kullanıcının
 * ilk gördüğü, devasa ve en dikkat çekici kısımdır.
 * Amacı: Ziyaretçiye "Ben kimim ve ne yapıyorum?" mesajını 3 saniyede vermektir.
 */
const Hero = () => {
  return (
    /* 
      EĞİTİM NOTU - Kapsayıcı Bölüm (Section):
      - 'id="home"': Navbar'daki 'Home' linkine tıklandığında sayfanın buraya kaymasını sağlar.
      - 'relative': İçindeki 'absolute' elemanları (örneğin arka plan resmi, scroll yazısı)
        bu kutunun sınırlarına göre konumlandırmamızı sağlar.
      - 'min-h-[90vh]': Ekran yüksekliğinin en az %90'ını kaplar (böylece devasa ve ferah durur).
      - 'flex items-center justify-center': İçindeki tüm elemanları yatayda ve dikeyde tam sayfanın ortasına kilitler.
      - 'overflow-hidden': Kutu dışına taşan herhangi bir grafik parçası olursa sayfada sağa sola kayma çizgisi çıkmasını engeller.
    */
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#121212]"
    >
      {/* 
        ARKA PLAN GÖRSELİ VE KARARTMA KATMANI (Dark Overlay):
        Orijinal tasarımdaki gibi dağ manzarasını arkaya koyuyoruz ancak
        yazıların ve profil resminin rahatça okunması için üzerine siyah filtre (overlay) çekiyoruz.
      */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        {/* 
          EĞİTİM NOTU - Degrade Karartma (Gradient Overlay):
          - 'bg-gradient-to-b': Yukarıdan aşağıya doğru renk geçişi yapar.
          - 'from-black/85': Tepede %85 siyahlık.
          - 'via-black/75': Ortada %75 siyahlık (dağ manzarası gizemli bir şekilde arkadan belli olur).
          - 'to-[#121212]': En altta ise sayfanın kendi arka plan rengi olan koyu grimsi siyaha (%100) bağlanır.
            Böylece sonraki "About" bölümüne geçerken aradaki çizgi kaybolur, su gibi akar!
        */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-[#121212]" />
      </div>

      {/* 
        ANA İÇERİK KUTUSU:
        - 'relative z-10': Bu kutuyu arka plan resminin ve siyah filtrenin ÜSTÜNE çıkarır.
        - 'text-center': İçindeki tüm metinleri ve resmi ortalar.
        - 'px-4': Mobilde sağdan soldan ekrana yapışmasın diye güvenlik boşluğu verir.
      */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">

        {/* YUVARLAK PROFİL FOTOĞRAFI KUTUSU */}
        <div className="relative mb-6 group">
          {/* 
            Kırmızı Işıma Efekti (Glow Effect):
            Fotoğrafın arkasına yerleştirdiğimiz hafif kırmızı parlama,
            fareyle fotoğrafın üstüne gelindiğinde canlanır!
          */}
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-500 rounded-full blur opacity-40 group-hover:opacity-80 transition duration-500" />

          {/* 
            Profil Fotoğrafının Kendisi:
            - 'w-36 h-36 md:w-44 md:h-44': Telefonda 144px, bilgisayarda 176px genişlik ve yükseklik.
            - 'rounded-full': Kare resmi tam bir daireye (yuvarlak) dönüştürür.
            - 'object-cover object-top': Resmin en-boy oranını bozmadan baş kısmına odaklanarak kırpar.
            - 'ring-4 ring-red-500/80': Fotoğrafın etrafına kırmızı şık bir çember çizer.
            - 'border-4 border-[#121212]': Çember ile resim arasına koyu bir ayraç koyar.
          */}
          <img
            src={profilePic}
            alt="Furkan - Portfolyo Profil Fotoğrafı"
            className="relative w-36 h-36 md:w-44 md:h-44 rounded-full object-cover object-top ring-4 ring-red-500/80 border-4 border-[#121212] shadow-2xl transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* 
          BÜYÜK BAŞLIK / İSİM:
          Kullanıcı Kuralı: Canlı Kırmızı (text-red-500)!
          - 'text-4xl md:text-6xl': Telefonda 36px, bilgisayarda 60px kocaman heybetli başlık.
          - 'font-extrabold': Çok kalın yazı tipi.
          - 'tracking-tight': Harflerin arasını biraz sıkılaştırıp modern bir dergi havası verir.
        */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-red-500 tracking-tight mb-3">
          Furkan Yazgülü
        </h1>

        {/* 
          ALT BAŞLIK / MESLEK TANIMI:
          - 'text-zinc-300': Arka planda kolay okunan tatlı açık gri.
          - 'text-lg md:text-xl': Okunaklı boyut.
          - 'font-medium': Orta kalınlık.
        */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-medium tracking-wide max-w-2xl">
          Full Stack Developer
        </p>

        {/* Ek Açıklama Rozeti / Etiketi */}
        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-red-400 text-xs md:text-sm">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Projeler İçin Uygun & İletişime Açık
        </div>
      </div>

      {/* 
        SOL ALT KÖŞEDEKİ "SCROLL DOWN" (AŞAĞI KAYDIR) GÖSTERGESİ:
        Orijinal tasarımdaki o zarif sol alt çizgi ve yazıyı birebir uyguluyoruz.
        - 'absolute bottom-8 left-8': Kapsayıcının sol alt köşesinden 32px içeride sabitler.
        - 'hidden sm:flex': Küçük ekranlarda yer kaplamasın diye gizler, tablet ve üstünde gösterir.
      */}
      <a
        href="#about"
        className="absolute bottom-8 left-6 md:left-12 hidden sm:flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-red-500 transition-colors group"
      >
        {/* Çizgi: Tasarımdaki ince çizgi, hover olunca uzar ve kırmızı olur */}
        <span className="w-8 h-[2px] bg-zinc-600 group-hover:bg-red-500 group-hover:w-12 transition-all duration-300" />
        <span>Scroll Down</span>
        <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform text-red-500" />
      </a>
    </section>
  );
};

export default Hero;
