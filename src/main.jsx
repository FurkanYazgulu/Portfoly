// StrictMode: geliştirme sırasında olası hataları erken yakalayan denetim modu
import { StrictMode } from 'react'

// createRoot: React 18'de uygulamayı HTML'e bağlamak için kullanılır
import { createRoot } from 'react-dom/client'

// Global stiller — Tailwind ve özel kurallar burada yüklenir
import './index.css'

import App from './App.jsx'

// ThemeProvider: tüm uygulamaya aydınlık/karanlık mod bilgisini sağlar
import { ThemeProvider } from './context/ThemeContext.jsx'

// index.html'deki <div id="root"> kutusuna React uygulamasını bağlıyoruz
createRoot(document.getElementById('root')).render(
  // StrictMode geliştirme yardımcısıdır, ekranda görünmez
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)