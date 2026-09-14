import React from 'react';
// Lucide kütüphanesinden tasarım, marka ve arayüz için kırmızı ikonlarımızı alıyoruz
import { Palette, Flame, Layout, ArrowUpRight } from 'lucide-react';

/**
 * EĞİTİM NOTU: Services (Hizmetler) Bileşeni Nedir?
 * --------------------------------------------------------------------------
 * Müşterilere veya işverenlere sunduğumuz profesyonel hizmetleri sergilediğimiz alandır.
 * Orijinal tasarımdaki 3 sütunlu kart (card) yapısını birebir kodluyoruz.
 */
const Services = () => {
  // Hizmet kartlarımızın verileri: 
  // Tek bir yerde tanımlamak, gelecekte yeni bir hizmet eklemeyi 
  // sadece 4 satır kopyalayıp yapıştırmak kadar basit hale getirir!
  const servicesData = [
    {
      id: 1,
      title: 'Web Tasarım',
      description: 'Kullanıcı dostu, modern ve responsive tasarımlar',
      // 'Palette' ikonu: Yaratıcı tasarım, renkler ve estetiği temsil eder
      icon: <Palette className="w-9 h-9 text-red-500 group-hover:scale-110 transition-transform duration-300" />,
    },
    {
      id: 2,
      title: 'Yazılım Geliştirme',
      description: 'Performans odaklı, ölçeklenebilir ve modern web uygulamaları geliştirme',
      // 'Flame' ikonu: Güçlü marka kimliği ve vizyonu temsil eder
      icon: <Flame className="w-9 h-9 text-red-500 group-hover:scale-110 transition-transform duration-300" />,
    },
    {
      id: 3,
      title: 'Kullanıcı Arayüzü',
      description: 'Kullanıcı deneyimi ve arayüz tasarımı',
      // 'Layout' ikonu: Modern UI/UX ekranlarını ve responsive yerleşimi temsil eder
      icon: <Layout className="w-9 h-9 text-red-500 group-hover:scale-110 transition-transform duration-300" />,
    },
  ];

  return (
    /* 
      EĞİTİM NOTU - Kapsayıcı Bölüm (Section):
      - 'id="services"': Menüden tıklandığında bu bölüme kaymayı sağlar.
      - 'py-20 md:py-28': Ferah üst-alt boşluk.
      - 'bg-[#0f0f10]': Önceki bölümden (#121212) çok hafif daha koyu, derin bir siyah.
    */
    <section id="services" className="py-20 md:py-28 bg-[#0f0f10] relative overflow-hidden">

      {/* 
        SAYFA GENİŞLİK SINIRLAYICISI (Container):
        İçeriği ekranın ortasında tutar (max 1280px).
      */}
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* 
          SAĞ ÜST KÖŞEDEKİ BÖLÜM NUMARASI: "02 —"
          Tasarımdaki gibi sağ köşede 02 rakamı ve kırmızı çizgi.
        */}
        <div className="flex items-center justify-end gap-2 mb-6">
          <span className="text-3xl md:text-5xl font-black text-zinc-700 tracking-tight">02</span>
          <span className="w-8 md:w-12 h-[2px] bg-red-500" />
        </div>

        {/* BAŞLIK ALANI */}
        <div className="mb-14">
          {/* Kırmızı Vurgulu Küçük Üst Başlık */}
          <span className="text-red-500 text-sm font-semibold uppercase tracking-widest block mb-2">
            Neler Yapıyorum?
          </span>

          {/* Ana Başlık */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Hizmetlerim
            <span className="inline-block w-10 h-1 bg-red-500 rounded-full" />
          </h2>
        </div>

        {/* 
          EĞİTİM NOTU - 3'LÜ KART IZGARASI (Grid):
          - 'grid': Izgara yapısını başlatır.
          - 'grid-cols-1': Telefonda kartlar alt alta tek sıra gelir (rahat okunur).
          - 'md:grid-cols-3': Tablet ve bilgisayarda (md) yan yana 3 eşit sütun oluşturur.
          - 'gap-8': Kartların arasına 32px mesafe koyar (kartlar birbirine yapışmaz).
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              /* 
                EĞİTİM NOTU - Kart Tasarımı ve Efektleri:
                - 'bg-zinc-900/50': Koyu grimsi siyah kart zemin rengi.
                - 'border border-red-500/30': Kullanıcımızın kuralı: Kırmızı ince kenarlık.
                - 'hover:border-red-500': Fare kartın üstüne gelince kırmızı kenarlık parlar.
                - 'rounded-2xl': Köşeleri çok şık yuvarlatır.
                - 'p-8': Kartın içindeki yazılar kenarlara yapışmasın diye 32px iç boşluk verir.
                - 'hover:-translate-y-2': Fareyle üstüne gelindiğinde kart 8 piksel havaya kalkar (3D derinlik hissi).
                - 'hover:shadow-2xl hover:shadow-red-500/10': Kartın altına tatlı bir kırmızı ışıma gölgesi yayar.
                - 'transition-all duration-300': Tüm bu hareketlerin 0.3 saniyede pürüzsüz gerçekleşmesini sağlar.
                - 'group': Kartın içindeki ikon veya ok işaretinin, karta gelindiğinde hareket etmesini tetikler.
              */
              className="group relative bg-zinc-900/50 border border-red-500/30 hover:border-red-500 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/10 flex flex-col justify-between"
            >
              <div>
                {/* 
                  KART İKONU:
                  Tasarımdaki gibi kırmızı renkli özel ikon.
                  Altında 24px boşluk (mb-6) bırakıyoruz.
                */}
                <div className="mb-6 inline-flex p-3.5 rounded-xl bg-red-950/30 border border-red-500/20 text-red-500">
                  {service.icon}
                </div>

                {/* KART BAŞLIĞI */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                  {service.title}
                </h3>

                {/* KART AÇIKLAMA YAZISI */}
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* 
                KART ALTI DETAY LİNKİ (Mikro İnteraksiyon):
                Fareyle karta gelindiğinde sağ üst köşeye bakan kırmızı bir ok belirir.
              */}
              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-400 group-hover:text-red-500 transition-colors">
                <span>Daha Fazla Bilgi</span>
                <ArrowUpRight size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
