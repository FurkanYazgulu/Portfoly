import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * EĞİTİM NOTU: React Context API ve Tema Yönetimi (Dark/Light Mode)
 * ---------------------------------------------------------------------------------
 * Neden Context Kullanıyoruz?
 * Bir portfolyoda tema (aydınlık/karanlık mod) bilgisine Navbar, Butonlar ve sayfanın
 * farklı yerleri ihtiyaç duyabilir. Normalde bu bilgiyi "prop" olarak en tepeden en aşağıya
 * tek tek aktarmak gerekir (buna "Prop Drilling" denir ve yönetimi zordur).
 * 
 * "Context API" ise sanki bir radyo yayını gibidir:
 * 1. ThemeContext.Provider bu yayını yapar (temayı ve değiştirme fonksiyonunu sunar).
 * 2. İsteyen her alt bileşen "useTheme()" kancasıyla (hook) bu yayını dinler ve kullanır.
 * 
 * localStorage ve Tailwind darkMode Entegrasyonu:
 * - Kullanıcının tercihi (dark veya light) tarayıcının yerel hafızasına (localStorage)
 *   kaydedilir. Sayfa yenilense veya kapatılıp açılsa bile tercih hatırlanır.
 * - Tailwind'in 'class' modunda çalışabilmesi için <html> etiketine "dark" sınıfı
 *   eklenir veya kaldırılır (document.documentElement.classList).
 */

// 1. Context nesnemizi oluşturuyoruz
const ThemeContext = createContext();

// 2. Temayı tüm uygulamaya sağlayan Provider (Sağlayıcı) bileşeni
export const ThemeProvider = ({ children }) => {
  // Başlangıç temasını belirliyoruz:
  // 1. Önce kullanıcının daha önceden seçip localStorage'a kaydettiği bir tema var mı bakarız.
  // 2. Yoksa, varsayılan olarak projenin orijinal koyu temasını ('dark') seçeriz.
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio_theme');
    if (savedTheme) {
      return savedTheme;
    }
    // Varsayılan olarak karanlık mod ile başla
    return 'dark';
  });

  // Tema her değiştiğinde bu useEffect çalışır:
  useEffect(() => {
    const root = document.documentElement; // <html> elemanı

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Kullanıcının tercihini tarayıcı hafızasına (localStorage) yaz
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]); // [theme]: Sadece tema değeri değiştiğinde çalıştır

  // Temayı tersine çeviren (açıksa kapatan, kapalıysa açan) pratik fonksiyon
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  // Alt bileşenlerin erişebileceği değerler paketi
  const value = {
    theme,              // 'dark' veya 'light' metni
    isDark: theme === 'dark', // boolean (true / false) - kontrolleri çok kolaylaştırır
    toggleTheme,        // temayı değiştiren tetikleyici fonksiyon
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Kolay kullanım için özel kanca (Custom Hook)
// Artık bileşenlerde sadece `const { theme, toggleTheme, isDark } = useTheme();` yazmak yeterlidir!
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme kancası sadece ThemeProvider sarmalayıcısı içinde kullanılabilir.');
  }
  return context;
};
