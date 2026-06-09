# 🎮 PixelStore – Oyun Mağazası

PixelStore, kullanıcıların oyunları listeleyebildiği, filtreleyebildiği ve satın alma simülasyonu yapabildiği modern bir web tabanlı oyun mağazasıdır. Herhangi bir backend kurulumuna ihtiyaç duymadan, tüm verileri tarayıcının yerel depolama alanında (LocalStorage ve SessionStorage) tutarak çalışır.[cite: 1, 2]

## ✨ Özellikler

*   **🛍️ Mağaza Vitrini:** Oyunların kapak görselleri, platform bilgileri ve stok durumlarıyla birlikte kartlar halinde sergilendiği ana sayfa.[cite: 1, 3]
*   **🔎 Dinamik Arama ve Filtreleme:** Oyunları isimlerine göre arama veya kategoriye (Aksiyon, RPG, Strateji vb.) göre anında filtreleme imkanı.[cite: 1, 3]
*   **📋 Katalog Görünümü:** Oyun detaylarının (fiyat, stok, platform) tablo formatında görüntülendiği kapsamlı liste.[cite: 1, 3]
*   **🔐 Kimlik Doğrulama:** SessionStorage ve LocalStorage destekli kullanıcı kayıt olma, giriş yapma ve profil görüntüleme sistemi.[cite: 2, 3]
*   **⚙️ Ürün Yönetimi (Admin):** Forma veri girerek yeni oyun ekleme, mevcut oyunları listeden silme ve stok/fiyat belirleme işlevleri.[cite: 1, 3]
*   **🛒 Satın Alma Simülasyonu:** Satın Al butonuna tıklandığında seçili oyunun stok miktarının dinamik olarak düşmesi.
*   **🌗 Tema Desteği:** Kullanıcı tercihini cihaz hafızasına kaydeden Gece/Gündüz (Dark/Light) modu.[cite: 1, 3]

## 🛠️ Kullanılan Teknolojiler

*   **HTML5 & CSS3:** Özel CSS değişkenleri ile modern bir UI mimarisi oluşturulmuştur.[cite: 3, 4]
*   **Vanilla JavaScript (ES6+):** Uygulamanın tüm state yönetimi ve mantığı (`app.js` ve `auth.js`) herhangi bir framework olmadan yazılmıştır.[cite: 1, 2]
*   **Bootstrap 5.3.3:** Responsive grid sistemi ve temel UI bileşenleri için entegre edilmiştir.[cite: 3]
*   **Bootstrap Icons:** Proje genelindeki vektörel ikonlar (tema butonu, profil, sepet vb.) için kullanılmıştır.[cite: 3]
*   **Google Fonts:** Tipografi için 'Syne' ve 'DM Sans' font aileleri tercih edilmiştir.

## 🚀 Kurulum ve Çalıştırma

Proje tamamen istemci tarafında (client-side) çalıştığı için kurulumu çok basittir:

1. Bu depoyu bilgisayarınıza klonlayın:
```bash
   git clone [https://github.com/KULLANICI_ADIN/pixelstore.git](https://github.com/KULLANICI_ADIN/pixelstore.git)
