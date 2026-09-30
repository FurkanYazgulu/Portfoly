import React, { useState, useEffect } from 'react';
// Hizmet kartlarında ve detay modalında kullanılacak ikonları lucide-react'tan alıyoruz
import { Palette, Flame, Layout, ArrowUpRight, X, CheckCircle2 } from 'lucide-react';

// Services: "Hizmetlerim" bölümü. Ziyaretçiye hangi konularda hizmet verdiğini
// 3 kart halinde gösteren bölüm.
// NOT: "Detaylar" butonuna tıklanınca sayfadan çıkmadan bir modal (overlay) açılıyor
// ve her hizmetin detaylı açıklaması gösteriliyor.
const Services = () => {

  // Hangi hizmetin detay modalının açık olduğunu tutan state.
  // null ise hiçbir modal açık değil, bir id tutuyorsa o hizmetin modalı açık demektir.
  const [activeModal, setActiveModal] = useState(null);

  // Modal açıkken arka planın kaydırılmasını engelliyoruz (scroll lock).
  // Böylece kullanıcı modal içeriğine odaklanır, arka plan kayarak dikkat dağıtmaz.
  useEffect(() => {
    if (activeModal !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    // Cleanup: bileşen kaldırılırsa scroll lock'u temizle
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  // Hizmetlerin listesi. Her kartı tek tek elle yazmak yerine burada veri olarak tutup
  // aşağıda .map() ile otomatik üretiyoruz. Yeni bir hizmet eklemek istersen
  // buraya yeni bir { } bloğu eklemen yeterli, tasarım kısmına dokunmana gerek kalmaz.
  // "detail" objesi, modal açıldığında gösterilecek detaylı bilgileri barındırıyor.
  const servicesData = [
    {
      id: 1,
      title: 'Web Tasarım',
      description: 'Kullanıcı dostu, modern ve responsive tasarımlar',
      // İkon burada JSX olarak, yani hazır boyut/renk/animasyon ayarlarıyla birlikte tanımlanıyor.
      icon: <Palette className="w-9 h-9 text-red-500 group-hover:scale-110 transition-transform duration-300" />,
      // Modal içinde gösterilecek detaylı bilgiler
      detail: {
        description:
          'Markanızın dijital dünyadaki yüzü olan web sitenizi modern, hızlı ve estetik standartlara uygun olarak tasarlıyorum. Kullanıcıların sitenizde kolayca gezinebilmesi ve tüm cihazlarda (mobil, tablet, masaüstü) kusursuz bir deneyim yaşaması için responsive (duyarlı) ve odaklı tasarımlar hazırlıyorum.',
        highlights: [
          'Mobil Uyumlu (Responsive) Arayüz Geliştirme',
          'Modern UI Trendleri ve Özgün Tasarım Konseptleri',
          'Hızlı Yüklenme Süreleri ve Temel SEO Uyumlu Yapı',
          'Dönüşüm Odaklı (Conversion-Driven) Sayfa Düzenleri',
        ],
      },
    },
    {
      id: 2,
      title: 'Yazılım Geliştirme',
      description: 'Performans odaklı, ölçeklenebilir ve modern web uygulamaları geliştirme',
      icon: <Flame className="w-9 h-9 text-red-500 group-hover:scale-110 transition-transform duration-300" />,
      detail: {
        description:
          'Güvenli, yüksek performanslı ve gelecekte kolayca büyütülebilecek (ölçeklenebilir) full-stack web uygulamaları geliştiriyorum. Kullanıcıların etkileşimde bulunduğu ön yüz teknolojilerinden, veri yönetimi ve sunucu süreçlerini kapsayan arka plan sistemlerine kadar uçtan uca modern mimariler kuruyorum.',
        highlights: [
          'Ön Yüz (Frontend) & Arka Plan (Backend) Mimarisi',
          'API Entegrasyonları ve Veritabanı Yönetimi',
          'Performans Optimizasyonu ve Güvenli Kod Standartları',
          'Yapay Zeka Entegrasyonu ve Bulut Hazırlığı',
        ],
      },
    },
    {
      id: 3,
      title: 'Kullanıcı Arayüzü',
      description: 'Kullanıcı deneyimi ve arayüz tasarımı',
      icon: <Layout className="w-9 h-9 text-red-500 group-hover:scale-110 transition-transform duration-300" />,
      detail: {
        description:
          'Dijital ürününüzün sadece güzel görünmesini değil, kullanıcılar için sezgisel, hızlı ve zahmetsiz olmasını sağlıyorum. Tasarımı doğrudan kod seviyesinde düşünerek; responsive (duyarlı), erişilebilir ve kullanıcı davranışlarına odaklı arayüzler geliştiriyorum.',
        highlights: [
          'Kullanıcı Odaklı Arayüz ve Deneyim Yapılandırması (UI/UX)',
          'Modüler ve Yeniden Kullanılabilir Bileşen Mimarısı (Component Libraries)',
          'İnteraktif Web Animasyonları ve Akıcı Kullanıcı Etkileşimleri',
          'Erişilebilirlik (Accessibility) ve Tüm Ekranlara Uyumluluk (Responsive)',
        ],
      },
    },
  ];

  // Modalı kapatan fonksiyon
  const closeModal = () => setActiveModal(null);

  // Aktif modalda gösterilecek hizmet verisini buluyoruz
  const activeService = servicesData.find((s) => s.id === activeModal);

  return (
    <>
      {/* id="services": menüden "Hizmetler"e tıklanınca buraya kaydırılır */}
      {/* bg-slate-100/70 dark:bg-[#0f0f10]: Aydınlık modda ferah açık gri, karanlık modda derin antrasit */}
      <section id="services" className="py-20 md:py-28 bg-slate-100/70 dark:bg-[#0f0f10] relative overflow-hidden transition-colors duration-300">

        {/* İçeriği ortalayan ve maksimum genişlikte tutan kapsayıcı */}
        <div className="max-w-7xl mx-auto px-6 relative">

          {/* Sağ üstteki "02 —" bölüm numarası ve yanındaki kırmızı çizgi */}
          <div className="flex items-center justify-end gap-2 mb-6">
            <span className="text-3xl md:text-5xl font-black text-slate-300 dark:text-zinc-700 tracking-tight transition-colors">02</span>
            <span className="w-8 md:w-12 h-[2px] bg-red-500" />
          </div>

          {/* Başlık bölümü */}
          <div className="mb-14">
            <span className="text-red-500 text-sm font-semibold uppercase tracking-widest block mb-2">
              Neler Yapıyorum?
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3 transition-colors">
              Hizmetlerim
              <span className="inline-block w-10 h-1 bg-red-500 rounded-full" />
            </h2>
          </div>

          {/* Kartların dizildiği ızgara (grid) alanı */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div
                key={service.id}
                // bg-white/90 dark:bg-zinc-900/50: aydınlıkta temiz beyaz, karanlıkta yarı saydam koyu kutu
                // border border-slate-200 dark:border-red-500/30: kenarlık stilleri
                className="group relative bg-white/90 dark:bg-zinc-900/50 border border-slate-200 dark:border-red-500/30 hover:border-red-500 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 shadow-sm hover:shadow-2xl hover:shadow-red-500/10 flex flex-col justify-between"
              >
                <div>
                  {/* İkon kutusu */}
                  <div className="mb-6 inline-flex p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/20 text-red-500">
                    {service.icon}
                  </div>

                  {/* Kartın başlığı */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>

                  {/* Kartın açıklama metni */}
                  <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* "Detaylar" butonu — tıklanınca modal açılıyor */}
                {/* NOT: <a> yerine <button> kullanıyoruz çünkü sayfadan çıkmıyoruz,
                    sadece bir state değiştirip modal gösteriyoruz. */}
                <button
                  onClick={() => setActiveModal(service.id)}
                  className="pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-zinc-400 hover:text-red-500 dark:hover:text-red-400 transition-colors w-full cursor-pointer"
                >
                  <span>Detaylar</span>
                  <ArrowUpRight size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          DETAY MODALI (Overlay)
          ═══════════════════════════════════════════════════════════════════
          activeModal bir hizmet id'si tuttuğunda gösterilir.
          Sayfadan çıkmadan, aynı site içinde detayları gösterir.
          - Arka plan: yarı saydam siyah karartma (backdrop)
          - Ön plan: glassmorphism detay kartı
          - ESC tuşu veya dışarı tıklama ile kapatılabilir
      */}
      {activeService && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal} // Dış alana (backdrop) tıklanınca modal kapanır
          onKeyDown={(e) => e.key === 'Escape' && closeModal()} // ESC ile de kapatılabilir
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Arka plan karartma katmanı (backdrop) */}
          {/* animate-fadeIn: yumuşak görünme animasyonu */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fadeIn" />

          {/* Modal içerik kartı */}
          {/* e.stopPropagation(): kartın kendisine tıklanınca kapanmasın diye
              tıklama olayının backdrop'a ulaşmasını engeller */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-zinc-900 border border-slate-200 dark:border-red-500/30 rounded-2xl shadow-2xl shadow-red-500/10 animate-fadeIn"
          >
            {/* Modal üst kısmı: kırmızı gradient şerit */}
            <div className="relative h-2 w-full bg-gradient-to-r from-red-500 via-rose-500 to-red-400 rounded-t-2xl" />

            {/* Modal içerik alanı */}
            <div className="p-6 sm:p-8">

              {/* Üst satır: İkon + Başlık + Kapatma butonu */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  {/* Hizmet ikonu — kartlardaki ile aynı stil, modal boyutuna uygun */}
                  <div className="inline-flex p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/20 text-red-500 shrink-0">
                    {activeService.icon}
                  </div>
                  <div>
                    {/* Hizmet başlığı */}
                    <h3
                      id="modal-title"
                      className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                    >
                      {activeService.title}
                    </h3>
                    {/* Küçük etiket */}
                    <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">
                      Hizmet Detayı
                    </span>
                  </div>
                </div>

                {/* Kapatma (X) butonu */}
                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-red-500 transition-colors cursor-pointer"
                  aria-label="Modalı Kapat"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Ayırıcı çizgi */}
              <div className="h-px w-full bg-slate-200 dark:bg-zinc-800 mb-6" />

              {/* Açıklama metni */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-red-500 uppercase tracking-wider mb-3">
                  Açıklama
                </h4>
                <p className="text-slate-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {activeService.detail.description}
                </p>
              </div>

              {/* Öne Çıkanlar (Highlights) listesi */}
              <div>
                <h4 className="text-sm font-semibold text-red-500 uppercase tracking-wider mb-4">
                  Sunulan Hizmet Detayları
                </h4>
                <div className="space-y-3">
                  {activeService.detail.highlights.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800 transition-colors"
                    >
                      {/* Her maddenin başındaki onay ikonu */}
                      <CheckCircle2 size={18} className="text-red-500 shrink-0 mt-0.5" />
                      <span className="text-slate-700 dark:text-zinc-300 text-sm font-medium">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal alt kısmı: İletişime yönlendiren buton */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-zinc-800">
                <a
                  href="#contact"
                  onClick={closeModal} // Linke tıklanınca modal kapansın
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 active:scale-95"
                >
                  <span>Bu Hizmet İçin İletişime Geç</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Bu bileşeni başka dosyalarda kullanabilmek için dışarı açıyoruz
export default Services;