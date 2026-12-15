import React from 'react';

// Odaklanılan çalışma alanları ve ilgili teknoloji etiketleri
const servicesData = [
  {
    title: 'Frontend Temelleri',
    description:
      'Semantik HTML5, CSS3 ve modern JavaScript (ES6+) ile temiz, erişilebilir ve her cihaza uyumlu arayüzler.',
    tags: ['Semantik HTML5 & CSS3', 'Responsive Tasarım'],
  },
  {
    title: 'Modern Arayüz & React',
    description:
      'React ile bileşen tabanlı mimari ve Tailwind CSS ile hızlı, tutarlı ve sürdürülebilir stil yönetimi.',
    tags: ['React Bileşen Mimarisi', 'Tailwind CSS'],
  },
  {
    title: 'Backend & Veri Katmanı',
    description:
      'Node.js ile REST API tasarımı, JWT tabanlı kimlik doğrulama ve PostgreSQL / Redis ile veri yönetimi.',
    tags: ['Node.js & REST API', 'PostgreSQL & Redis'],
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-transparent py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
            Hizmetler & Odak Alanları
          </h2>
          <p className="text-sm text-zinc-400">
            Temiz, ölçeklenebilir ve uçtan uca yazılım çözümleri
          </p>
        </div>

        {/* 3 sütunlu kart ızgarası */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {servicesData.map((service) => (
            <div
              key={service.title}
              className="bg-[#0d0d0d]/85 backdrop-blur-sm border border-white/10 rounded-xl p-5 flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <div>
                <h3 className="text-lg font-semibold text-white mb-2.5 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="space-y-2">
                {service.tags.map((tag) => (
                  <div
                    key={tag}
                    className="bg-[#161616]/90 border border-white/[0.06] rounded-md px-3 py-2 text-xs text-zinc-400"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

/*
  KOD ÖZETİ (Services.jsx):
  - `#services` bölümüdür; odaklanılan teknik alanları tek bir `servicesData` dizisinden besleyerek `.map()` ile kartlara dönüştürür.
  - `grid-cols-1 md:grid-cols-3` yapısı mobilde 1, masaüstünde 3 eşit sütun oluşturur.
  - Kartlarda kullanılan `bg-[#0d0d0d]/85 backdrop-blur-sm` sınıfları, arka plandaki yıldız ve kara delik animasyonunu tamamen kapatmadan yazıların net okunmasını sağlar.
  - Yeni bir hizmet kartı eklemek veya metin güncellemek için JSX yapısına dokunmadan yalnızca `servicesData` dizisini düzenlemek yeterlidir.
*/
