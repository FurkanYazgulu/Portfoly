// React'ın "StrictMode" adlı özel bir bileşenini içeri alıyoruz.
// Bu, geliştirme sırasında olası hataları/yanlış kullanımları yakalamaya yardımcı olan,
// ekranda hiçbir görsel karşılığı olmayan bir "denetim modu" gibi düşünülebilir.
import { StrictMode } from 'react'

// "createRoot": React 18 ve sonrasında, React uygulamasını gerçek HTML sayfasına
// bağlamak (mount etmek) için kullanılan fonksiyon.
import { createRoot } from 'react-dom/client'

// Az önce açıkladığımız CSS dosyasını buraya import ediyoruz.
// Böylece Tailwind stilleri ve özel scrollbar/smooth-scroll kuralları tüm siteye uygulanmış olur.
// Not: Bu satırın en tepelerde, App'ten önce olması önemlidir, aksi halde bazı stiller geç yüklenebilir.
import './index.css'

// Sitenin ana bileşeni olan App'i içeri alıyoruz (App.jsx dosyasında tanımlamıştık)
import App from './App.jsx'

// Tema sağlayıcımızı (ThemeProvider) içeri alıyoruz.
// Böylece uygulamanın her yeri aydınlık/karanlık mod bilgisine ve değiştirme fonksiyonuna erişebilir.
import { ThemeProvider } from './context/ThemeContext.jsx'

// Bu satır, React uygulamasının gerçekten nereye "boyanacağını" belirler:
// document.getElementById('root') -> index.html dosyasında <div id="root"></div> şeklinde
// tanımlı olan boş kutuyu bulur.
// createRoot(...).render(...) -> React'a "senin çizdiğin her şeyi bu kutunun içine bas" der.
createRoot(document.getElementById('root')).render(
  // StrictMode ile App'i sarmalamak, React'a "geliştirme sırasında ekstra kontrolcü ol,
  // olası hataları erken yakala" demektir. Bu, tarayıcıda görünen bir HTML etiketi DEĞİLDİR,
  // sadece React'a özel bir geliştirme yardımcısıdır.
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)