<div align="center">

# Furkan Yazgülü — Kişisel Portfolyo

**Full Stack Developer Adayı**

Siyah-beyaz monokrom tasarıma, animasyonlu kara delik ve etkileşimli yıldız arka planına sahip kişisel portfolyo web uygulaması.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![EmailJS](https://img.shields.io/badge/EmailJS-Integrated-FF6C37?style=for-the-badge&logo=mailgun&logoColor=white)](https://www.emailjs.com/)
[![License](https://img.shields.io/badge/License-MIT-white.svg?style=for-the-badge)](#-lisans)

[Özellikler](#-öne-çıkan-özellikler) • [Teknolojiler](#%EF%B8%8F-kullanılan-teknolojiler) • [Proje Yapısı](#-proje-dizin-yapısı) • [Kurulum](#-kurulum-ve-çalıştırma) • [İletişim](#-geliştirici--iletişim)

</div>

---

## 📌 Proje Hakkında

Bu proje, **Furkan Yazgülü**'nün eğitim geçmişini, teknik odak alanlarını, geliştirme yaklaşımını ve iletişim kanallarını sade ve tutarlı bir arayüzle sunan kişisel portfolyo web sitesidir.

Ön yüz mimarisinde **React 19**, **Vite 8** ve **Tailwind CSS** kullanılmıştır. Saf siyah (`#000000`) zemin üzerinde yüksek kontrastlı monokrom kartlar, özel **FY** faviconu, **HTML5 Canvas** tabanlı animasyonlu kara delik/yıldız arka planı ve **EmailJS** entegrasyonlu iletişim formu içerir.

---

## ✨ Öne Çıkan Özellikler

- **Animasyonlu Kara Delik & Yıldız Arka Planı (`BlackHoleBackground.jsx`)**:
  - `window.devicePixelRatio` desteğiyle yüksek DPI ekranlarda keskin (HiDPI) 60fps Canvas çizimi.
  - Saf siyah olay ufku, beyaz foton halkası, kütleçekimsel mercek halkaları ve dönen toplanma diski.
  - Tüm ekrana (`24x24` katmanlı ızgara) eşit dağılmış, kara delikle aynı yönde yavaşça dönen 576 nokta yıldız.
  - Fare imleci yıldızlara yaklaştığında yıldızların yumuşakça (`lerp`) ters yöne kaydığı etkileşimli animasyon.
- **Monokrom Hero Alanı (`Hero.jsx`)**: Sol sütunda geliştirici tanıtımı, GitHub profil butonu ve sosyal bağlantılar; sağ sütunda **Full Stack Developer Adayı** başlığı.
- **Hizmetler & Odak Alanları (`Services.jsx`)**: *Frontend Temelleri*, *Modern Arayüz & React* ve *Backend & Veri Katmanı* alanlarını tanıtan 3 sütunlu kart yapısı.
- **Hakkımda & Yaklaşımım (`About.jsx`)**: Sivas Cumhuriyet Üniversitesi Bilişim Sistemleri ve Teknolojileri eğitimi, üreterek öğrenme yaklaşımını özetleyen 3 numaralı kart (`01`–`03`) ve GitHub bağlantısı.
- **Geliştirme Sürecim (`Skills.jsx`)**: Planlama & Mimari, Versiyonlama & Açık Kod, Bilinçli İnceleme & Pratik ve Yayına Alma & Süreklilik adımlarını gösteren 4 aşamalı süreç kartları.
- **Çalışan İletişim Formu (`Contact.jsx`)**: EmailJS ile arka uç (backend) sunucusu gerektirmeden e-posta gönderimi, alan doğrulama, hızlı konu seçimi ve `Clipboard API` ile tek tıkla e-posta kopyalama.
- **Akıllı Navigasyon (`Navbar.jsx`)**: Sayfa kaydırma konumuna göre aktif bölümü vurgulayan ScrollSpy, yumuşak kaydırma (`smooth scroll`), `fy` monogramı ve mobil açılır menü.

---

## 🛠️ Kullanılan Teknolojiler

### Çekirdek & Ön Yüz (Frontend)
- **React 19** — Bileşen tabanlı kullanıcı arayüzü mimarisi
- **Vite 8** — Hızlı geliştirme sunucusu (HMR) ve üretim derlemesi
- **Tailwind CSS 3.4** — Monokrom tasarım sistemi ve duyarlı (responsive) düzen
- **HTML5 Canvas API** — Kara delik, toplanma diski ve etkileşimli yıldız alanı animasyonu
- **Lucide React** — Minimalist SVG ikonlar

### Entegrasyon & Araçlar
- **EmailJS (`@emailjs/browser`)** — İletişim formundan doğrudan e-posta gönderimi
- **Oxlint** — Hızlı JavaScript/React kod analizi

---

## 📁 Proje Dizin Yapısı

```bash
Portfolyö/
├── public/
│   ├── favicon.svg              # Siyah zemin üzerinde beyaz "FY" ikonu
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── BlackHoleBackground.jsx  # HiDPI Canvas kara delik & dönen yıldız arka planı
│   │   ├── Navbar.jsx               # Sabit üst menü, ScrollSpy ve mobil menü
│   │   ├── Hero.jsx                 # Karşılama bölümü ve ana unvan
│   │   ├── Services.jsx             # 3 sütunlu Hizmetler & Odak Alanları kartları
│   │   ├── About.jsx                # Hakkımda ve 3 adımlı Yaklaşımım kartları
│   │   ├── Skills.jsx               # 4 aşamalı Geliştirme Sürecim bölümü
│   │   ├── Contact.jsx              # EmailJS iletişim formu ve pano kopyalama
│   │   └── Footer.jsx               # Telif bilgisi, sosyal linkler ve başa dön butonu
│   ├── App.jsx                      # Ana sayfa düzeni ve bölüm birleştirme
│   ├── index.css                    # Tailwind direktifleri ve özel scrollbar stilleri
│   └── main.jsx                     # React kök giriş noktası
├── .env                             # EmailJS ortam değişkenleri
├── index.html                       # HTML şablonu ve meta bilgileri
├── package.json                     # Bağımlılıklar ve npm komutları
├── tailwind.config.js               # Tailwind CSS yapılandırması
└── vite.config.js                   # Vite yapılandırması
```

---

## 🚀 Kurulum ve Çalıştırma

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/FurkanYazgulu/Portfoly.git
cd Portfoly
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
```

### 3. Ortam Değişkenlerini Tanımlayın
Kök dizinde `.env` dosyasını oluşturun veya mevcut olanı düzenleyin:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> [!NOTE]
> İletişim formunun e-posta gönderebilmesi için [EmailJS](https://www.emailjs.com/) hesabınızdan aldığınız Service ID, Template ID ve Public Key değerlerini `.env` dosyasına eklemeniz gerekir.

### 4. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```
Tarayıcınızda `http://localhost:5173` adresinden projeyi görüntüleyebilirsiniz.

### 5. Diğer Komutlar
```bash
# Üretim için optimize derleme alır
npm run build

# Derlenen üretim kodunu yerel sunucuda önizler
npm run preview

# Kod kalitesi ve lint kontrolü yapar
npm run lint
```

---

## 👨‍💻 Geliştirici & İletişim

**Furkan Yazgülü** — Full Stack Developer Adayı

- **E-posta:** [yazgulufurkan6@gmail.com](mailto:yazgulufurkan6@gmail.com)
- **GitHub:** [@FurkanYazgulu](https://github.com/FurkanYazgulu)
- **LinkedIn:** [Furkan Yazgülü](https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/)
- **Konum:** Sivas / İstanbul, Türkiye

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) kapsamında lisanslanmıştır.
