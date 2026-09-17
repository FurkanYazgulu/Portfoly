import React from 'react';
// Kullanıcımızın istediği kural: Profil resmini assets klasöründen çağırıyoruz
import profilePic from '../assets/benim-fotografim.jpg';
// Şık arayüz ikonlarımızı lucide-react kütüphanesinden alıyoruz
import { 
  Download, 
  CheckCircle2, 
  User, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Mail, 
  Code2, 
  Sparkles,
  Send
} from 'lucide-react';

/**
 * EĞİTİM NOTU: About (Hakkımda) Bileşeni Nedir?
 * --------------------------------------------------------------------------
 * Bu bileşen ziyaretçiye tecrübelerimizi, kim olduğumuzu, odaklandığımız teknolojileri
 * ve iletişim bilgilerimizi düzenli, estetik bir ızgara (grid) sistemiyle sunar.
 * Tasarımda sol tarafta dikey büyük fotoğraf ve yüzen rozet, sağ tarafta ise
 * biyografi, teknoloji hapları, ikonlu bilgi kutusu, çift buton ve istatistik şeridi yer alır.
 */
const About = () => {
  /**
   * EĞİTİM NOTU: Veriyi Dizi (Array) Olarak Tutmanın Önemi
   * --------------------------------------------------------------------------
   * Bilgileri JSX içinde tek tek elle yazmak yerine bir dizi (array) ve nesne (object)
   * yapısında tutarız. Böylece yarın bir gün telefonunuzu, e-postanızı veya yaşınızı
   * değiştirmek isterseniz tasarıma hiç dokunmadan sadece bu listeyi güncellemeniz yeterli olur!
   */
  const personalInfo = [
    { 
      label: 'Ad Soyad', 
      value: 'Furkan Yazgülü',
      icon: <User size={15} className="text-red-400" />
    },
    { 
      label: 'Yaş', 
      value: '19',
      icon: <Calendar size={15} className="text-red-400" />
    },
    { 
      label: 'Eğitim', 
      value: 'Sivas Cumhuriyet Üniv.',
      icon: <GraduationCap size={15} className="text-red-400" />
    },
    { 
      label: 'Bölüm', 
      value: 'Bilişim Sistemleri ve Tek.',
      icon: <Code2 size={15} className="text-red-400" />
    },
    { 
      label: 'Konum', 
      value: 'Sivas / İstanbul, TR',
      icon: <MapPin size={15} className="text-red-400" />
    },
    { 
      label: 'Deneyim', 
      value: '2 Yıl (Geliştirme & Projeler)',
      icon: <Briefcase size={15} className="text-red-400" />
    },
    { 
      label: 'E-posta', 
      value: 'yazgulufurkan6@gmail.com',
      icon: <Mail size={15} className="text-red-400" />
    },
    { 
      label: 'Durum', 
      value: 'Staj & Projelere Açık',
      icon: <Sparkles size={15} className="text-red-400" />,
      isAvailable: true 
    },
  ];

  /**
   * EĞİTİM NOTU: Teknoloji Hapları (Tech Badges / Pills)
   * --------------------------------------------------------------------------
   * Portfolyoyu ziyaret eden bir yazılımcı veya İK uzmanı ilk 5 saniyede
   * hangi dilleri/araçları kullandığımızı görmek ister. Bu listeyi `.map()` ile
   * döngüye alıp estetik buton görünümlü rozetler olarak basarız.
   */
  const skills = [
    'React',
    'JavaScript (ES6+)',
    'Tailwind CSS',
    'Python',
    'Flask',
    'MySQL',
    'HTML5 / CSS3',
    'Git & GitHub'
  ];

  /**
   * EĞİTİM NOTU: İstatistik Sayaçları (Stats Data)
   * --------------------------------------------------------------------------
   * Sayfanın altında ziyaretçiye güven ve dinamizm aşılayan özet metriklerdir.
   */
  const stats = [
    { value: '2+', label: 'Yıl Kodlama Merakı' },
    { value: '10+', label: 'Geliştirilen Çalışma & Proje' },
    { value: '8+', label: 'Kullanılan Teknoloji' },
    { value: '%100', label: 'Öğrenme & Gelişim Tutkusu' },
  ];

  return (
    /* 
      EĞİTİM NOTU - Kapsayıcı Bölüm (Section):
      - 'id="about"': Navbar'daki 'Hakkımda' linkine tıklandığında buraya gelinmesini sağlar.
      - 'py-20 md:py-28': Üstten ve alttan ferah iç boşluk (padding) bırakır.
      - 'bg-[#121212]': Koyu grimsi siyah ana arka plan.
      - 'relative overflow-hidden': İçerideki bulanık ışımalar dışarı taşmasın diye.
    */
    <section id="about" className="py-20 md:py-28 bg-[#121212] relative overflow-hidden">
      {/* 
        ARKAPLAN AMBIENT IŞIMA (Glow Effect):
        Kırmızı rengin %5 opaklığıyla sol arkada tatlı bir derinlik hissi yaratır.
        'pointer-events-none': Farenin bu ışımaya tıklamasını engeller, arkadaki butonlar rahat çalışır.
      */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* 
        SAYFA GENİŞLİK SINIRLAYICISI (Container):
        - 'max-w-7xl mx-auto px-6': İçeriği en fazla 1280px genişlikte tutar ve ortalar.
      */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* 
          SAĞ ÜST KÖŞEDEKİ BÖLÜM NUMARASI: "01 —"
          - 'text-zinc-700 font-black': Silik koyu gri zarif sayaç rakamı.
          - 'w-8 md:w-12 h-[2px] bg-red-500': Rakamın yanındaki karakteristik kırmızı çizgi.
        */}
        <div className="flex items-center justify-end gap-2 mb-8 md:mb-12">
          <span className="text-3xl md:text-5xl font-black text-zinc-700 tracking-tight">01</span>
          <span className="w-8 md:w-12 h-[2px] bg-red-500" />
        </div>

        {/* 
          EĞİTİM NOTU - 12 Kolonluk CSS Grid (Izgara):
          - 'grid-cols-1 lg:grid-cols-12': Mobilde alt alta 1 kolon, büyük ekranda 12 eşit parçaya böl.
          - 'gap-12 lg:gap-16': Kolonlar arasına 48px - 64px nefes alma boşluğu ver.
          - 'items-center': Fotoğraf ile metin bloğunu dikeyde ortala.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* 
            SOL SÜTUN: DİKEY PROFİL FOTOĞRAFI + YÜZEN ROZET (12 parçanın 5'i)
          */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md group">
              
              {/* Fotoğraf arkasındaki kırmızı degrade ambient gölge */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-red-600/20 via-red-500/10 to-transparent rounded-3xl blur-xl group-hover:bg-red-600/25 transition duration-500" />

              {/* 
                Fotoğraf Çerçevesi:
                - 'aspect-[4/5]': Profesyonel portre oranı (4 birim genişlik, 5 birim boy).
                - 'rounded-2xl overflow-hidden': Köşeleri 16px yuvarlar ve taşmaları keser.
                - 'border border-zinc-800 group-hover:border-red-500/40': Üzerine gelince kırmızılaşan ince çerçeve.
              */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-800 group-hover:border-red-500/40 shadow-2xl bg-zinc-900 transition-colors duration-300">
                <img
                  src={profilePic}
                  alt="Furkan Yazgülü - Profil Portresi"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Alt degrade karartma filtresi (Resmin altını çerçeveyle kaynaştırır) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
              </div>

              {/* 
                EĞİTİM NOTU - YÜZEN DENEYİM ROZETİ (Floating Glassmorphism Badge):
                - 'absolute -bottom-4 -right-2 sm:-bottom-5 sm:-right-4': Fotoğraf kutusunun dışına taşırarak 3D derinlik katar.
                - 'backdrop-blur-md': Arkasındaki görüntüyü buzlu cam gibi bulanıklaştırır.
                - 'group-hover:-translate-y-1': Fotoğrafın üzerine gelindiğinde rozet yukarı doğru tatlıca süzülür.
              */}
              <div className="absolute -bottom-4 -right-2 sm:-bottom-5 sm:-right-4 bg-[#18181b]/95 border border-red-500/40 backdrop-blur-md px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 transform group-hover:-translate-y-1 transition-transform duration-300">
                <div className="p-2.5 bg-red-600/20 text-red-500 rounded-lg border border-red-500/30">
                  <Code2 size={22} />
                </div>
                <div>
                  <span className="block text-[11px] text-zinc-400 font-medium uppercase tracking-wider">Hedef & Vizyon</span>
                  <span className="block text-sm font-bold text-white">Full Stack Developer</span>
                </div>
              </div>

            </div>
          </div>

          {/* 
            SAĞ SÜTUN: METİNLER, BİLGİ KUTUSU VE AKSİYONLAR (12 parçanın 7'si)
          */}
          <div className="lg:col-span-7 space-y-6">

            {/* BAŞLIK GRUBU */}
            <div>
              {/* Küçük Kırmızı Vurgu Başlığı */}
              <span className="text-red-500 text-sm font-semibold uppercase tracking-widest block mb-1">
                Tanışalım
              </span>
              {/* Ana Başlık ve Kırmızı Yatay Çizgi */}
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
                Hakkımda
                <span className="inline-block w-10 h-1 bg-red-500 rounded-full" />
              </h2>
            </div>

            {/* AÇIKLAMA METİNLERİ: Rahat okunan, iki dengeli ve akıcı paragraf */}
            <div className="space-y-3.5 text-zinc-300 text-base leading-relaxed">
              <p>
                Merhaba, ben <span className="text-white font-semibold">Furkan Yazgülü</span>. 
                Sivas Cumhuriyet Üniversitesi <span className="text-zinc-100 font-medium">Bilişim Sistemleri ve Teknolojileri</span> bölümünde 
                öğrenim görüyorum. Modern web teknolojilerine olan ilgimle, işlevsel ve estetik dijital deneyimler 
                üreten bir <span className="text-red-400 font-medium">Full Stack Developer</span> olma yolunda tutkuyla ilerliyorum.
              </p>
              <p className="text-zinc-400 text-sm sm:text-base">
                Yazılım serüvenime <span className="text-zinc-200 font-medium">Frontend</span> tarafında <span className="text-zinc-200 font-medium">React</span> ve modern <span className="text-zinc-200 font-medium">JavaScript</span> ile başladım; 
                arka planda ise <span className="text-zinc-200 font-medium">Python & Flask</span> ve veritabanı yönetiminde <span className="text-zinc-200 font-medium">MySQL</span> üzerine kendimi geliştiriyorum. 
                Karşılaştığım her yeni problemi, kendimi ileriye taşımak ve kalıcı tecrübeler edinmek adına eşsiz bir fırsat olarak görüyorum.
              </p>
            </div>

            {/* 
              EĞİTİM NOTU - ODAKLANILAN TEKNOLOJİLER (Tech Badges):
              - 'flex flex-wrap gap-2': Ekran küçülürse etiketler alt satıra otomatik sarılır (wrap).
              - 'hover:border-red-500/50 hover:text-red-400': Fareyle üzerine gelindiğinde interaktif kırmızı ışıltı.
            */}
            <div className="pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 block mb-2.5">
                Odaklandığım Teknolojiler:
              </span>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:border-red-500/50 hover:text-red-400 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* 
              EĞİTİM NOTU - KIRMIZI KENARLIKLI BİLGİ KUTUSU (Info Box):
              - 'border border-red-500/40': İnce ve estetik kırmızı kenarlık.
              - 'bg-zinc-900/50 backdrop-blur-sm': Yarı saydam koyu arka plan.
              - 'grid grid-cols-1 sm:grid-cols-2': Mobilde 1 kolon, tablet ve PC'de 2 kolon.
            */}
            <div className="border border-red-500/40 bg-zinc-900/50 backdrop-blur-sm rounded-xl p-5 sm:p-6 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
                {personalInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-2.5 py-1 border-b border-zinc-800/40 sm:border-none">
                    {/* Bilgi İkonu Kapsayıcısı */}
                    <span className="p-1.5 rounded-md bg-zinc-800/60 border border-zinc-700/50 flex-shrink-0">
                      {info.icon}
                    </span>

                    {/* Bilgi Başlığı (örn: Yaş, Eğitim) */}
                    <span className="font-semibold text-zinc-400 text-xs sm:text-sm min-w-[70px]">
                      {info.label}:
                    </span>

                    {/* Bilgi Değeri */}
                    <span className="text-zinc-200 text-xs sm:text-sm font-medium flex items-center gap-1.5 truncate">
                      {info.value}
                      {/* 'Müsait' durumu için yeşil yanıp sönen nabız noktası */}
                      {info.isAvailable && (
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" title="Müsait" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 
              EĞİTİM NOTU - ÇİFTLİ AKSİYON BUTONLARI (Call to Action - CTA):
              1. Birincil Buton (Primary): 'CV'mi İndir' - Dolu kırmızı, en dikkat çekici ana aksiyon.
              2. İkincil Buton (Secondary / Ghost): 'İletişime Geç' - Transparan çerçeveli, kullanıcıyı yormayan alternatif aksiyon.
            */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              {/* Birincil Buton: CV İndir */}
              <a
                href="#download-cv"
                onClick={(e) => {
                  e.preventDefault();
                  alert('CV İndirme simülasyonu: CV dosyanız buraya bağlanacaktır!');
                }}
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm tracking-wider uppercase px-7 py-3.5 rounded-lg shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-200 group"
              >
                <span>CV'mi İndir</span>
                <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* İkincil Buton: İletişime Geç */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 border border-zinc-700 hover:border-red-500 text-zinc-300 hover:text-white hover:bg-red-500/10 font-semibold text-sm tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 group"
              >
                <span>İletişime Geç</span>
                <Send size={16} className="text-zinc-400 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>

          </div>
        </div>

        {/* 
          EĞİTİM NOTU - İSTATİSTİK ŞERİDİ (Metrics / Stats Strip):
          - 'mt-16 pt-10 border-t border-zinc-800/80': Üst kısımla arasına zarif bir ayraç çizgi koyar.
          - 'grid grid-cols-2 md:grid-cols-4': Mobilde 2x2, bilgisayarda 4'lü yan yana dizilim sağlar.
          - 'group-hover:scale-105': Fareyle kutunun üstüne gelince sayılar hafifçe büyüyerek canlılık hissi verir.
        */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-zinc-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-xl bg-zinc-900/30 border border-zinc-800/60 hover:border-red-500/30 transition-colors text-center sm:text-left group"
            >
              <div className="text-2xl sm:text-3xl font-black text-red-500 tracking-tight group-hover:scale-105 transform transition-transform">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
