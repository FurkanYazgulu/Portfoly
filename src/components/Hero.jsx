import React from 'react';
// Arka planda kullanılacak dağ manzarası görselini içeri alıyoruz
import heroBg from '../assets/hero-bg.jpg';
// "Aşağı kaydır" göstergesindeki ok ikonunu lucide-react'tan alıyoruz
import { ArrowDown } from 'lucide-react';

// Hero: kullanıcı siteye girdiğinde en üstte, ilk gördüğü büyük karşılama bölümü.
// Amacı, ziyaretçiye birkaç saniye içinde ne yaptığımızı ve vizyonumuzu aktarmak.
// NOT: Profil fotoğrafı, isim ve "Full Stack Developer" rozeti kullanıcının isteğiyle kaldırıldı;
// odak tamamen slogan ve eylem butonlarına verildi.
const Hero = () => {
  return (
    // <section>: bu bölümün ana kapsayıcısı
    // id="home": menüdeki "Home" linkine tıklanınca tarayıcı buraya kaydırır
    // relative: içindeki "absolute" konumlu elemanların (arka plan resmi, scroll yazısı vb.) buna göre yerleşmesini sağlar
    // min-h-screen: yüksekliği tam ekran kadar olsun (slogan daha merkezi ve baskın görünsün diye)
    // flex items-center justify-center: içindeki her şeyi hem yatayda hem dikeyde tam ortaya hizalar
    // overflow-hidden: kutunun dışına taşan hiçbir şey görünmesin, sayfa yatayda kaymasın diye
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 dark:bg-[#121212] transition-colors duration-300"
    >
      {/* Arka plan resmi katmanı.
          absolute inset-0: bu kutuyu section'ın dört bir yanına tam yapıştırır (arka planı komple kaplar).
          z-0: en arkada dursun diye katman sırası (z-index) düşük tutuluyor.
          bg-cover: resim, taştığı kısımlar kırpılarak kutuyu tam doldursun.
          bg-center: resmin ortası referans alınsın.
          scale-105: resim %5 büyütülmüş halde durur (kenarlarda boşluk görünmesin diye küçük bir güvenlik payı). */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url(${heroBg})` }} // arka plan resmi satır-içi (inline) style ile veriliyor
      >
        {/* Resmin üstüne binen degrade (gradient) katmanı.
            from-black/85 via-black/75: Yazıların net okunması için üst ve orta kısım koyu kalır.
            to-slate-50 dark:to-[#121212]: En altta, aydınlık modda hafif grimsi-beyaza (slate-50),
            karanlık modda ise sitenin orijinal koyu rengine (#121212) kusursuzca erir. */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-slate-50 dark:to-[#121212] transition-colors duration-300" />
      </div>

      {/* Asıl görünür içerik (slogan ve butonlar) burada başlıyor.
          relative z-10: bu kutuyu arka plan resminin VE karartma katmanının önüne/üstüne çıkarır.
          text-center: içindeki metinleri ortalar.
          max-w-5xl mx-auto: slogan ve başlığın ferah görünmesi için genişlik 5xl yapıldı.
          flex flex-col items-center justify-center: elemanları dikey sırayla, tam ortalanmış şekilde dizer. */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center justify-center">

        {/* 
            EĞİTİM NOTU: Slogan Başlığı & 'DÖNÜŞTÜRELİM' Vurgusu
            -------------------------------------------------------------------------
            1. 'bg-clip-text text-transparent': Metne normal tek renk vermek yerine,
               CSS degrade (gradient) boyamasını harflerin içine hapsederek fütüristik
               ve parıldayan bir görünüm elde ederiz.
            2. 'drop-shadow-[0_0_25px_rgba(239,68,68,0.5)]': "DÖNÜŞTÜRELİM" kelimesine
               neon kırmızı bir ışıma verir, böylece sayfada ilk göze çarpan odak noktası olur.
            3. Altındaki kırmızı çizgi detayı kelimenin önemini pekiştirir.
        */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight max-w-5xl leading-[1.3] mb-6 uppercase overflow-visible">
          DİJİTAL DÖNÜŞÜMÜNÜZÜ BİRLİKTE MİMARİYE{' '}
          {/* 
              NOT: Türkçe Ö/Ü harflerindeki üst noktalar bg-clip-text ile kırpılabiliyor.
              pt-[0.15em] ile üstten boşluk, -mt-[0.15em] ile görsel hizalama düzeltmesi,
              box-decoration-break: clone ile satır kırılmalarında tutarlı gradient sağlanıyor.
          */}
          <span
            className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400 drop-shadow-[0_0_25px_rgba(239,68,68,0.6)] pt-[0.15em] -mt-[0.15em] overflow-visible"
            style={{ WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone' }}
          >
            DÖNÜŞTÜRELİM
            {/* Kelimenin altındaki zarif kırmızı ışıltılı çizgi */}
            <span className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-[3px] sm:h-[4px] bg-gradient-to-r from-red-500 via-rose-500 to-red-400 rounded-full shadow-[0_0_12px_rgba(239,68,68,0.8)]" />
          </span>
        </h1>

        {/* Açıklama Metni: Ziyaretçiye değer önerisini ve vizyonu anlatan metin */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-zinc-300 font-normal leading-relaxed max-w-2xl mb-10">
          Yapay zeka entegrasyonlu, yüksek performanslı ve geleceğe hazır full-stack yazılım çözümleri üretiyorum.
          Fikirlerinizi yaşayan, dinamik ve ölçeklenebilir ürünlere dönüştürmek için buradayım.
        </p>

        {/* Hızlı Eylem Butonları (Call-To-Action) */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* İletişim bölümüne yönlendiren ana kırmızı buton */}
          <a
            href="#contact"
            className="px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 active:scale-95 flex items-center gap-2 group cursor-pointer"
          >
            <span>Projeyi Başlatalım</span>
            <span className="text-base group-hover:translate-x-1 transition-transform">→</span>
          </a>

          {/* Hizmetlere yönlendiren ikincil buton */}
          <a
            href="#services"
            className="px-6 py-3.5 rounded-xl bg-white/10 dark:bg-zinc-900/80 hover:bg-white/20 dark:hover:bg-zinc-800 text-white border border-white/20 dark:border-zinc-700/80 hover:border-red-500/50 font-semibold text-sm transition-all duration-300 backdrop-blur-sm hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            Hizmetleri İncele
          </a>
        </div>

      </div>

      {/* Sol altta duran "Scroll Down" (aşağı kaydır) yönlendirmesi */}
      <a
        href="#about"
        className="absolute bottom-8 left-6 md:left-12 hidden sm:flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-400 hover:text-red-500 transition-colors group"
      >
        {/* Küçük yatay çizgi */}
        <span className="w-8 h-[2px] bg-zinc-400 dark:bg-zinc-600 group-hover:bg-red-500 group-hover:w-12 transition-all duration-300" />
        <span>Scroll Down</span>
        <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform text-red-500" />
      </a>
    </section>
  );
};

// Bu bileşeni başka dosyalarda kullanabilmek için dışarı açıyoruz
export default Hero;