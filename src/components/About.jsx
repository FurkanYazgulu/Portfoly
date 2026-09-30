import React from 'react';
// Profil fotoğrafını assets klasöründen içeri alıyoruz, "profilePic" adında bir değişkene atıyoruz
import profilePic from '../assets/benim-fotografim.jpg';
// lucide-react kütüphanesinden, sayfada kullanacağımız hazır ikonları tek tek çekiyoruz
// (her ikon aslında küçük bir çizim/component, <Download /> gibi kullanılabiliyor)
import { 
  Download, 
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

// "About" adında bir fonksiyon tanımlıyoruz. React'ta her sayfa parçası (bölüm) aslında bir fonksiyondur.
// Bu fonksiyon çalıştığında ekrana "Hakkımda" bölümünü çizer.
const About = () => {

  // personalInfo: kişisel bilgilerin listesi (dizi/array).
  // Her bir { } süslü parantez bir "nesne" (obje), yani bir bilgi satırını temsil ediyor.
  // label = bilginin adı, value = bilginin değeri, icon = yanında gösterilecek ikon
  const personalInfo = [
    { 
      label: 'Ad Soyad', 
      value: 'Furkan Yazgülü',
      icon: <User size={15} className="text-red-400" /> // ikon burada küçük bir bileşen gibi kullanılıyor, boyutu 15px, rengi kırmızımsı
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
      isAvailable: true // bu özel alan true (doğru) olduğunda, kod aşağıda yeşil "müsait" noktasını gösterecek
    },
  ];

  // skills: teknoloji etiketlerinin (badge) listesi. Sadece bir metin dizisi, obje değil.
  // Aşağıda .map() ile bu listenin her elemanı ekrana bir "kutucuk" olarak basılacak.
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

  // stats: sayfanın altındaki istatistik kutucuklarının verisi (2 Yıl, 10+ Proje vb.)
  const stats = [
    { value: '2+', label: 'Yıl Kodlama Merakı' },
    { value: '10+', label: 'Geliştirilen Çalışma & Proje' },
    { value: '8+', label: 'Kullanılan Teknoloji' },
    { value: '%100', label: 'Öğrenme & Gelişim Tutkusu' },
  ];

  // return (...) : Fonksiyon ekrana ne çizeceğini burada söylüyor.
  // İçindeki her şey aslında HTML gibi görünen ama JavaScript içinde yazılan "JSX" dediğimiz özel bir yapı.
  return (
    // <section>: Sayfanın "Hakkımda" bölümünü saran ana kutu
    // id="about" -> menüden "Hakkımda"ya tıklanınca tarayıcı bu noktaya kaydırır
    // bg-slate-50 dark:bg-[#121212]: Aydınlık modda açık slate-50, karanlık modda koyu #121212
    <section id="about" className="py-20 md:py-28 bg-slate-50 dark:bg-[#121212] relative overflow-hidden transition-colors duration-300">

      {/* Arka planda sol tarafta bulanık kırmızı bir "ışık topu" efekti */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* İçeriği ortalayan ve maksimum genişlikte tutan sarmalayıcı kutu */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Sağ üstte görünen "01 —" bölüm numarası ve yanındaki kırmızı çizgi */}
        <div className="flex items-center justify-end gap-2 mb-8 md:mb-12">
          <span className="text-3xl md:text-5xl font-black text-slate-300 dark:text-zinc-700 tracking-tight transition-colors">01</span>
          <span className="w-8 md:w-12 h-[2px] bg-red-500" />
        </div>

        {/* Ana ızgara (grid) yapısı: sayfayı 12 eşit sütuna böler */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* SOL BLOK: Profil fotoğrafı (lg:col-span-5) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md group">
              
              {/* Fotoğrafın arkasında kırmızı gölge/ışıma katmanı */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-red-600/20 via-red-500/10 to-transparent rounded-3xl blur-xl group-hover:bg-red-600/25 transition duration-500" />

              {/* Fotoğrafın kendisini saran çerçeve kutusu */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 group-hover:border-red-500/40 shadow-2xl bg-white dark:bg-zinc-900 transition-colors duration-300">
                <img
                  src={profilePic}
                  alt="Furkan Yazgülü - Profil Portresi"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Fotoğrafın altına doğru hafif karartma */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
              </div>

              {/* Fotoğrafın sağ alt köşesinden taşan rozet kutusu */}
              <div className="absolute -bottom-4 -right-2 sm:-bottom-5 sm:-right-4 bg-white/95 dark:bg-[#18181b]/95 border border-slate-200 dark:border-red-500/40 backdrop-blur-md px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 transform group-hover:-translate-y-1 transition-all duration-300">
                <div className="p-2.5 bg-red-600/20 text-red-500 rounded-lg border border-red-500/30">
                  <Code2 size={22} />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500 dark:text-zinc-400 font-medium uppercase tracking-wider">Hedef & Vizyon</span>
                  <span className="block text-sm font-bold text-slate-900 dark:text-white">Full Stack Developer</span>
                </div>
              </div>

            </div>
          </div>

          {/* SAĞ BLOK: Yazılar, bilgi kutusu ve butonlar (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">

            {/* Başlık kısmı */}
            <div>
              <span className="text-red-500 text-sm font-semibold uppercase tracking-widest block mb-1">
                Tanışalım
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3 transition-colors">
                Hakkımda
                <span className="inline-block w-10 h-1 bg-red-500 rounded-full" />
              </h2>
            </div>

            {/* Tanıtım paragrafları */}
            <div className="space-y-3.5 text-slate-600 dark:text-zinc-300 text-base leading-relaxed transition-colors">
              <p>
                Merhaba, ben <span className="text-slate-900 dark:text-white font-semibold">Furkan Yazgülü</span>. 
                Sivas Cumhuriyet Üniversitesi <span className="text-slate-800 dark:text-zinc-100 font-medium">Bilişim Sistemleri ve Teknolojileri</span> bölümünde 
                öğrenim görüyorum. Modern web teknolojilerine olan ilgimle, işlevsel ve estetik dijital deneyimler 
                üreten bir <span className="text-red-500 font-medium">Full Stack Developer</span> olma yolunda tutkuyla ilerliyorum.
              </p>
              <p className="text-slate-500 dark:text-zinc-400 text-sm sm:text-base">
                Yazılım serüvenime <span className="text-slate-700 dark:text-zinc-200 font-medium">Frontend</span> tarafında <span className="text-slate-700 dark:text-zinc-200 font-medium">React</span> ve modern <span className="text-slate-700 dark:text-zinc-200 font-medium">JavaScript</span> ile başladım; 
                arka planda ise <span className="text-slate-700 dark:text-zinc-200 font-medium">Python & Flask</span> ve veritabanı yönetiminde <span className="text-slate-700 dark:text-zinc-200 font-medium">MySQL</span> üzerine kendimi geliştiriyorum. 
                Karşılaştığım her yeni problemi, kendimi ileriye taşımak ve kalıcı tecrübeler edinmek adına eşsiz bir fırsat olarak görüyorum.
              </p>
            </div>

            {/* Teknoloji etiketleri (badge) bölümü */}
            <div className="pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 block mb-2.5">
                Odaklandığım Teknolojiler:
              </span>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:border-red-500 hover:text-red-500 shadow-sm transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Kişisel bilgi kutusu */}
            <div className="border border-red-500/30 dark:border-red-500/40 bg-white/90 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl p-5 sm:p-6 shadow-xl transition-colors">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
                {personalInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-2.5 py-1 border-b border-slate-100 dark:border-zinc-800/40 sm:border-none">
                    <span className="p-1.5 rounded-md bg-slate-100 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-700/50 flex-shrink-0 text-red-500">
                      {info.icon}
                    </span>

                    <span className="font-semibold text-slate-500 dark:text-zinc-400 text-xs sm:text-sm min-w-[70px]">
                      {info.label}:
                    </span>

                    <span className="text-slate-800 dark:text-zinc-200 text-xs sm:text-sm font-medium flex items-center gap-1.5 truncate">
                      {info.value}
                      {info.isAvailable && (
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" title="Müsait" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Butonlar: "CV'mi İndir" ve "İletişime Geç" */}
            <div className="pt-2 flex flex-wrap items-center gap-4">

              {/* CV İndir butonu */}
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

              {/* İletişime Geç butonu */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 border border-slate-300 dark:border-zinc-700 hover:border-red-500 text-slate-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-white hover:bg-red-500/10 font-semibold text-sm tracking-wide px-6 py-3.5 rounded-lg transition-all duration-200 group"
              >
                <span>İletişime Geç</span>
                <Send size={16} className="text-slate-400 dark:text-zinc-400 group-hover:text-red-500 group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>

          </div>
        </div>

        {/* En alttaki istatistik şeridi */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-slate-200 dark:border-zinc-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-xl bg-white/90 dark:bg-zinc-900/30 border border-slate-200 dark:border-zinc-800/60 hover:border-red-500/30 shadow-sm transition-colors text-center sm:text-left group"
            >
              <div className="text-2xl sm:text-3xl font-black text-red-500 tracking-tight group-hover:scale-105 transform transition-transform">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// Bu bileşeni, projenin başka dosyalarından import edip kullanabilmemiz için dışarı açıyoruz (export)
export default About;