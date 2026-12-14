import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * Tema Yönetimi (Dark / Light Mode) — Context API
 * ─────────────────────────────────────────────────
 * Tema bilgisini "prop drilling" yapmadan (her bileşene tek tek aktarmadan) tüm
 * uygulamaya sunmak için Context kullanılıyor. Radyo yayını gibi düşün:
 *   - ThemeProvider yayını başlatır (temayı ve toggleTheme'i sağlar)
 *   - İsteyen herhangi bir alt bileşen useTheme() ile bu yayına bağlanır
 *
 * localStorage: Kullanıcının seçimi saklanır; sayfa yenilense de tercih korunur.
 * Tailwind 'class' modu: <html> etiketine "dark" sınıfı eklenip kaldırılarak çalışır.
 */

const ThemeContext = createContext();

// ThemeProvider: tüm uygulamayı sarmalar ve tema değerlerini aşağıya aktarır
export const ThemeProvider = ({ children }) => {
  // Başlangıç teması: önce localStorage'a bakılır, yoksa varsayılan 'dark'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio_theme');
    return savedTheme ?? 'dark';
  });

  // Tema değişince <html> sınıfını güncelle ve localStorage'a yaz
  useEffect(() => {
    const root = document.documentElement; // <html> elemanı

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    localStorage.setItem('portfolio_theme', theme); // [theme]: sadece tema değişince çalışır
  }, [theme]);

  // Temayı ters çevirir (dark → light, light → dark)
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  // Alt bileşenlere sunulan değerler
  const value = {
    theme,                       // 'dark' | 'light'
    isDark: theme === 'dark',    // boolean — koşullu render için kullanışlı
    toggleTheme,                 // temayı değiştiren tetikleyici
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// useTheme: bileşenlerde `const { theme, toggleTheme, isDark } = useTheme();` ile kullanılır
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme kancası sadece ThemeProvider sarmalayıcısı içinde kullanılabilir.');
  }
  return context;
};
