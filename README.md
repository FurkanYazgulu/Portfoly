<div align="center">

# 🚀 Furkan Yazgülü — Portfolio Website

**Full Stack Developer & UI/UX Designer**

Modern, dinamik, yüksek performanslı ve çift tema (Dark/Light) destekli kişisel portfolyo web uygulaması.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![EmailJS](https://img.shields.io/badge/EmailJS-Integrated-FF6C37?style=for-the-badge&logo=mailgun&logoColor=white)](https://www.emailjs.com/)
[![License](https://img.shields.io/badge/License-MIT-red.svg?style=for-the-badge)](#-lisans)

[Özellikler](#-öne-çıkan-özellikler) • [Teknolojiler](#%EF%B8%8F-kullanılan-teknolojiler) • [Proje Yapısı](#-proje-dizin-yapısı) • [Kurulum](#-kurulum-ve-çalıştırma) • [İletişim](#-geliştirici--iletişim)

---

</div>

## 📌 Proje Hakkında

Bu proje, modern web geliştirme standartlarına uygun olarak tasarlanmış, **Furkan Yazgülü**'nün kişisel projelerini, uzmanlık alanlarını ve hizmetlerini sergileyen interaktif bir portfolyo web sitesidir.

Ön yüz mimarisinde **React 19** ve **Tailwind CSS** kullanılmış; şık cam efekti (glassmorphism), neon kırmızı aksanlar, detay modalları ve **EmailJS** entegrasyonlu çalışan iletişim formu ile zenginleştirilmiştir.

---

## ✨ Öne Çıkan Özellikler

- 🌓 **Karanlık / Aydınlık Tema (Dark & Light Mode)**: `ThemeContext` ile tarayıcı hafızasında saklanan (LocalStorage) ve yumuşak geçişli çift tema desteği.
- 🎯 **Dinamik Hero Alanı**: Dikkat çekici fütüristik degrade tipografi, degrade arka plan katmanı ve hızlı aksiyon (CTA) butonları.
- 👤 **Detaylı Hakkımda Bölümü**: Kişisel bilgiler, eğitim durumu, deneyim istatistikleri ve teknoloji yetkinlik rozetleri.
- 🛠️ **Etkileşimli Hizmetler (Services)**: Web Tasarım, Yazılım Geliştirme ve Kullanıcı Arayüzü alanlarını tanıtan, sayfa içi kaydırmayı kilitleyen (scroll-lock) detay modalları.
- 📬 **Çalışan İletişim Formu (EmailJS)**: Harici bir sunucu (backend) kurulumuna ihtiyaç duymadan doğrudan tarayıcı üzerinden çalışan e-posta iletimi, alan doğrulama (validation) ve geri bildirim mesajları.
- 📋 **Tek Tıkla Pano Kopyalama (Clipboard API)**: E-posta adresini kopyalama butonu ve animasyonlu durum bildirimi.
- 🧭 **Akıllı Navigasyon (ScrollSpy & Smooth Scroll)**: Sayfa kaydırıldıkça ilgili menü elemanını otomatik vurgulayan akıllı Navbar ve mobil hamburger menü.
- 📱 **Tam Responsive Tasarım**: Mobil, tablet ve geniş ekran cihazlarda pürüzsüz görüntüleme deneyimi.

---

## 🛠️ Kullanılan Teknolojiler

### Çekirdek & Ön Yüz (Frontend)
- **React 19** — Bileşen tabanlı modern kullanıcı arayüzü mimarisi
- **Vite 8** — Işık hızında HMR (Hot Module Replacement) ve optimize edilmiş derleme
- **Tailwind CSS 3.4** — Utility-first CSS yaklaşımı ile özelleştirilmiş tasarım sistemi
- **Lucide React** — Modern, hafif ve tutarlı SVG ikon kütüphanesi

### Entegrasyon & Araçlar
- **EmailJS (`@emailjs/browser`)** — İletişim formundan doğrudan e-posta gönderimi
- **Oxlint** — Yüksek performanslı JavaScript/React kod analizi (linter)

---

## 📁 Proje Dizin Yapısı

```bash
Portfolyo/
├── public/                 # Statik dosyalar ve favicon
├── src/
│   ├── assets/             # Görseller, arkaplanlar ve profil fotoğrafları
│   ├── components/         # Modüler React bileşenleri
│   │   ├── Navbar.jsx      # ScrollSpy, mobil menü ve tema değiştirici
│   │   ├── Hero.jsx        # Karşılama alanı ve aksiyon butonları
│   │   ├── About.jsx       # Biyografi, istatistikler ve yetenekler
│   │   ├── Services.jsx    # Hizmet kartları ve detay modalları
│   │   ├── Contact.jsx     # EmailJS destekli interaktif iletişim formu
│   │   └── Footer.jsx      # Alt bilgi, sosyal linkler ve başa dön butonu
│   ├── context/
│   │   └── ThemeContext.jsx# Dark/Light mod state yönetimi
│   ├── App.jsx             # Ana bileşen montajı
│   ├── index.css           # Global stiller ve Tailwind direktifleri
│   └── main.jsx            # React kök giriş noktası
├── .env                    # EmailJS API ortam değişkenleri
├── index.html              # HTML şablonu ve SEO meta etiketleri
├── package.json            # Bağımlılıklar ve npm komutları
├── tailwind.config.js      # Tailwind CSS konfigürasyonu
└── vite.config.js          # Vite konfigürasyonu
```

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları takip edebilirsiniz:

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
> İletişim formunun sorunsuz e-posta gönderebilmesi için [EmailJS](https://www.emailjs.com/) üzerinden bir hesap oluşturup kendi Service ID, Template ID ve Public Key bilgilerinizi tanımlayabilirsiniz.

### 4. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```
Tarayıcınızda `http://localhost:5173` adresine giderek projeyi görüntüleyebilirsiniz.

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

**Furkan Yazgülü** — Full Stack Developer & UI/UX Designer

- **E-posta:** [yazgulufurkan6@gmail.com](mailto:yazgulufurkan6@gmail.com)
- **GitHub:** [@FurkanYazgulu](https://github.com/FurkanYazgulu)
- **LinkedIn:** [Furkan Yazgülü](https://www.linkedin.com/in/furkan-yazg%C3%BCl%C3%BC-8b2281355/)
- **Konum:** Sivas / İstanbul, Türkiye

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) kapsamında lisanslanmıştır. Dilediğiniz gibi inceleyebilir, fork'layabilir ve geliştirebilirsiniz.
