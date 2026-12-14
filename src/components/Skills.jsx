import React from 'react';

const processSteps = [
  {
    step: '01',
    title: 'Planlama & Mimari',
    description:
      'Problemi küçük parçalara ayırıyor, veri akışını ve bileşen yapısını kodlamaya başlamadan netleştiriyorum.',
    tags: ['Modüler Yapı', 'Temiz Mimari'],
  },
  {
    step: '02',
    title: 'Versiyonlama & Açık Kod',
    description:
      'Her aşamayı anlamlı commit adımlarıyla Git üzerinden takip ediyor, projelerimi GitHub’da açık tutuyorum.',
    tags: ['Git Akışı', 'GitHub'],
  },
  {
    step: '03',
    title: 'Bilinçli İnceleme & Pratik',
    description:
      'Her konuyu küçük çalışan projelerle pekiştiriyor; yapay zekayı hazır kod için değil, kod inceleme ve anlama amacıyla kullanıyorum.',
    tags: ['Kod İnceleme', 'Hata Ayıklama'],
  },
  {
    step: '04',
    title: 'Yayına Alma & Süreklilik',
    description:
      'Linux temelleri, otomatik test/derleme (CI/CD) ve temel bulut servisleriyle ürünleri canlı ortama hazırlıyorum.',
    tags: ['Linux & CI/CD', 'Bulut Temelleri'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-transparent py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Geliştirme Sürecim
          </h2>
          <p className="text-xs text-zinc-400">
            Bir fikirden çalışan ürüne giderken izlediğim mühendislik adımları
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="bg-[#0d0d0d]/85 backdrop-blur-sm border border-white/10 rounded-xl p-5 flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <div>
                <span className="inline-block text-[11px] font-semibold text-zinc-500 mb-2">
                  {item.step}
                </span>
                <h3 className="text-sm font-semibold text-white mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#1a1a1a]/90 border border-white/[0.08] rounded-md px-2.5 py-1 text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
