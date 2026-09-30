/** 
 * EĞİTİM NOTU: tailwind.config.js Dosyası Nedir?
 * -------------------------------------------------------------
 * Bu dosya Tailwind CSS'in "kumanda merkezidir".
 * 1. 'content' dizisi: Tailwind'e "Benim HTML ve JSX dosyalarımı tara,
 *    orada yazdığım class'ları bul ve sadece onları CSS'e çevir" der.
 *    Böylece sitenizde kullanmadığınız binlerce stil pakete dahil edilmez ve site jet gibi hızlı açılır!
 * 2. 'theme': Renk paletlerini, yazı tiplerini (font), animasyonları özelleştirdiğimiz yerdir.
 */

/** @type {import('tailwindcss').Config} */
export default {
  // EĞİTİM NOTU: darkMode: 'class'
  // -------------------------------------------------------------
  // Bu ayar sayesinde Tailwind, HTML kök elemanında (<html class="dark">)
  // "dark" sınıfı olup olmadığına bakar. Varsa "dark:..." ile başlayan
  // stilleri devreye alır, yoksa varsayılan aydınlık (light) stilleri kullanır.
  darkMode: 'class',

  // Projemizdeki tüm JSX ve HTML dosyalarını taramasını söylüyoruz
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Özel renkler ve gölgeler tanımlayabiliriz
      colors: {
        darkBg: '#121212',       // Kullanıcımızın istediği koyu grimsi siyah ton
        darkCard: '#18181b',     // Kartlar ve kutular için hafif ton farkı (zinc-900)
        accentRed: '#ef4444',    // Canlı kırmızı vurgu rengimiz (red-500)
      },
      fontFamily: {
        // Modern ve okunaklı Inter yazı tipi
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      // Modal ve açılır menü gibi bileşenlerin yumuşak görünmesi için
      // fadeIn animasyonu tanımlıyoruz
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out forwards',
      },
    },
  },
  plugins: [],
}
