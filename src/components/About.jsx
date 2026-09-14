import React from 'react';
// Kullanıcımızın istediği kural: Profil resmini assets klasöründen çağırıyoruz
import profilePic from '../assets/benim-fotografim.jpg';
// CV İndirme butonu için şık bir 'Download' ikonu alıyoruz
import { Download, CheckCircle2 } from 'lucide-react';

/**
 * EĞİTİM NOTU: About (Hakkımda) Bileşeni Nedir?
 * --------------------------------------------------------------------------
 * Bu bileşen ziyaretçiye tecrübelerimizi, kim olduğumuzu ve iletişim bilgilerimizi
 * düzenli bir ızgara (grid) sistemiyle sunar.
 * Tasarımda sol tarafta dikey büyük fotoğraf, sağ tarafta ise bilgiler ve buton yer alır.
 */
const About = () => {
  // Kişisel bilgileri bir dizi (array) ve nesne (object) yapısında tutuyoruz.
  // Bu sayede yarın bir gün telefonunuzu veya yaşınızı değiştirmek isterseniz
  // sadece bu listeyi güncellemeniz yeterli olacaktır!
  const personalInfo = [
    { label: 'Ad', value: 'Furkan Yazgülü' },
    { label: 'Yaş', value: '19' },
    { label: 'Telefon', value: '+90 555 555 55 55' },
    { label: 'Adres', value: 'İstanbul, Türkiye' },
    { label: 'Deneyim', value: '2 Yıl' },
    { label: 'Freelance', value: 'Müsait', isAvailable: true },
    { label: 'Skype', value: 'furkanyazg' },
    { label: 'Dribbble', value: 'furkanyazg' },
  ];

  return (
    /* 
      EĞİTİM NOTU - Kapsayıcı Bölüm (Section):
      - 'id="about"': Navbar'daki 'About' linkine tıklandığında buraya gelinmesini sağlar.
      - 'py-20 md:py-28': Üstten ve alttan ferah iç boşluk (padding) bırakır.
      - 'bg-[#121212]': Koyu grimsi siyah ana arka plan.
      - 'relative': Bölüm numarası gibi elemanları köşelere sabitleyebilmek için.
    */
    <section id="about" className="py-20 md:py-28 bg-[#121212] relative overflow-hidden">

      {/* 
        SAYFA GENİŞLİK SINIRLAYICISI (Container):
        'max-w-7xl mx-auto px-6': Ekran ne kadar devasa olursa olsun 
        içeriği 1280px genişlikte tutar ve ekranın tam ortasına yerleştirir.
      */}
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* 
          SAĞ ÜST KÖŞEDEKİ BÖLÜM NUMARASI: "01 —"
          Orijinal tasarımdaki gibi bölümün sağ üstünde havalı bir sayaç numarası.
          - 'text-zinc-600': Silik açık gri renk (gözü yormaz, arka planda zarif durur).
          - 'text-3xl md:text-5xl': Büyük rakam boyutu.
          - 'font-bold': Kalın yazı.
        */}
        <div className="flex items-center justify-end gap-2 mb-8 md:mb-12">
          <span className="text-3xl md:text-5xl font-black text-zinc-700 tracking-tight">01</span>
          <span className="w-8 md:w-12 h-[2px] bg-red-500" />
        </div>

        {/* 
          EĞİTİM NOTU - CSS Grid (Izgara) Mimarisi:
          - 'grid': Elemanları kutular şeklinde yan yana veya alt alta dizmemizi sağlar.
          - 'grid-cols-1': Telefonda her şeyi alt alta tek sütun yap (mobil ekran dar olduğu için).
          - 'lg:grid-cols-12': Bilgisayar ekranında (lg: 1024px ve üzeri) ekranı 12 eşit parçaya böl.
          - 'gap-12 lg:gap-16': Sol sütun ile sağ sütun arasına 48px - 64px nefes alma boşluğu bırak.
          - 'items-center': İki sütunu dikey eksende birbirine göre tam ortala.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* 
            SOL SÜTUN: DİKEY PROFİL FOTOĞRAFI (12 parçanın 5'ini kaplar)
            - 'lg:col-span-5': Büyük ekranda 12 kolonluk ızgaranın 5 kolonunu bu resme ayırıyoruz.
          */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md group">
              {/* Fotoğrafın arkasındaki hafif kırmızı gölge katmanı */}
              <div className="absolute -inset-2 bg-red-600/10 rounded-2xl blur-lg group-hover:bg-red-600/20 transition duration-500" />

              {/* 
                Fotoğraf Çerçevesi:
                - 'aspect-[4/5]': Dikey şık portre oranı.
                - 'rounded-2xl': Köşeleri çok tatlı bir şekilde 16px yuvarlar.
                - 'overflow-hidden': Köşeleri yuvarladığımızda resmin köşelerden taşmasını engeller.
                - 'border border-zinc-800': Çok zarif gri bir çerçeve çizgisi.
              */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-900">
                <img
                  src={profilePic}
                  alt="Razan Smith - Profil Portresi"
                  /* 
                    - 'w-full h-full object-cover': Kutunun içini tamamen doldurur ve resmi asla yamultmaz.
                    - 'group-hover:scale-105': Fare resmin üstüne gelince hafifçe yakınlaşır (zoom efekti).
                    - 'transition-transform duration-700': Bu yakınlaşmayı 0.7 saniyede pamuk gibi yumuşak yapar.
                  */
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Resmin alt kısmına hafif koyu degrade çekiyoruz ki çerçeveyle kusursuz bütünleşsin */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              </div>
            </div>
          </div>

          {/* 
            SAĞ SÜTUN: METİNLER, BİLGİ KUTUSU VE BUTON (12 parçanın 7'sini kaplar)
            - 'lg:col-span-7': Büyük ekranda 12 kolonluk alanın kalan 7 kolonunu doldurur.
          */}
          <div className="lg:col-span-7 space-y-6">

            {/* BAŞLIK GRUBU */}
            <div>
              {/* 
                Küçük Vurgu Başlığı: "Discover"
                - 'text-red-500': Kullanıcımızın kuralı: Kırmızı renk!
                - 'text-sm font-semibold uppercase tracking-widest': Küçük, kalın, büyük harf ve harf araları açık.
              */}
              <span className="text-red-500 text-sm font-semibold uppercase tracking-widest block mb-1">
                Discover
              </span>

              {/* 
                Ana Başlık: "About Me"
                - 'text-3xl sm:text-4xl font-extrabold text-white': Kocaman beyaz başlık.
              */}
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
                Hakkımda
                {/* Başlığın yanındaki minik kırmızı çizgi detayı */}
                <span className="inline-block w-10 h-1 bg-red-500 rounded-full" />
              </h2>
            </div>

            {/* AÇIKLAMA METNİ (Bio Paragrafı) */}
            <p className="text-zinc-400 text-base leading-relaxed">
              Benim adım <span className="text-zinc-200 font-medium">Furkan Yazgülü</span>. Full-Stack Developer olma yolunda ilerleyen bir öğrenciyim.
            </p>

            {/* 
              KIRMIZI KENARLIKLI BİLGİ KUTUSU (Info Box):
              Kullanıcımızın Kesin Kuralı:
              - 'border border-red-500/40': İnce ve estetik kırmızı kenarlık.
              - 'bg-zinc-900/40': Koyu grimsi siyah, hafif yarı saydam arka plan.
              - 'rounded-xl p-6': Yuvarlatılmış köşeler ve 24px iç boşluk.
            */}
            <div className="border border-red-500/40 bg-zinc-900/40 backdrop-blur-sm rounded-xl p-6 sm:p-7 shadow-lg">
              {/* 
                İçerideki 2 sütunlu ızgara:
                - 'grid grid-cols-1 sm:grid-cols-2': Telefonda tek sütun, tablet ve PC'de 2 sütun.
                - 'gap-y-3.5 gap-x-8': Satırlar arasına 14px, sütunlar arasına 32px boşluk koyar.
              */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-8 text-sm">
                {personalInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-2">
                    {/* Başlık (örn: Name, Phone, Age) */}
                    <span className="font-bold text-zinc-200 min-w-[90px]">
                      {info.label}:
                    </span>
                    {/* Değer (örn: Razan Smith, New York) */}
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      {info.value}
                      {/* 'Available' yanına canlı yeşil/kırmızı aktiflik noktası koyuyoruz */}
                      {info.isAvailable && (
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Müsait" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 
              DOWNLOAD CV BUTONU:
              Kullanıcımızın Kuralı: İçi dolu kırmızı (bg-red-600)!
              - 'bg-red-600 hover:bg-red-700': Normalde kırmızı, üzerine gelince bir tık daha koyu kırmızı.
              - 'text-white font-bold': Beyaz ve kalın yazı.
              - 'px-8 py-3.5': Rahat tıklanabilen dolgun buton boyutu.
              - 'rounded-lg': Yumuşak köşeler.
              - 'shadow-lg shadow-red-600/30': Butonun altına kırmızı ışık huzmesi verir.
              - 'hover:-translate-y-0.5': Fareyle üstüne gelince buton 2 piksel yukarı kalkar (canlılık hissi).
              - 'active:scale-95': Tıklandığında hafifçe içeri basılır.
            */}
            <div className="pt-2">
              <a
                href="#download-cv"
                onClick={(e) => {
                  e.preventDefault();
                  alert('CV İndirme simülasyonu: CV dosyanız buraya bağlanacaktır!');
                }}
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm tracking-wider uppercase px-8 py-3.5 rounded-lg shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-200 group"
              >
                <span>CV'mi İndir</span>
                <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
