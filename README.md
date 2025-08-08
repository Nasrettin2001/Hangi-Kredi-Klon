# HangiKredi Web Sayfası

Bu proje, HangiKredi.com’un benzeri olarak geliştirilmiş bir kredi karşılaştırma sayfasıdır.
Arayüz React ile geliştirilmiştir.
Şu an için veriler mock olarak sunulmakta olup, ilerleyen aşamalarda .NET Core Web API ile entegrasyonu planlanmaktadır.

## 🎯 Proje Özeti

**HangiKredi Web Sayfası**, kullanıcıların farklı bankaların kredi tekliflerini karşılaştırabileceği, hesaplama yapabileceği ve en uygun kredi seçeneğini bulabileceği kapsamlı bir platformdur.

### 🌟 Ana Özellikler

- **Kredi Hesaplama**: Tutar ve vadeye göre detaylı hesaplama
- **Çoklu Kredi Türü**: İhtiyaç, Konut, Araç, Kobi kredileri
- **Banka Karşılaştırma**: 20+ banka teklifini karşılaştırma
- **Responsive Tasarım**: Mobil ve masaüstü uyumlu
- **Modern UI/UX**: HangiKredi.com benzeri profesyonel tasarım

## 🏗️ Proje Yapısı

```
HangiKredi Web Page/
├── frontend/                 # React uygulaması
│   ├── src/
│   │   ├── components/       # React bileşenleri
│   │   ├── services/         # API ve mock data servisleri
│   │   └── ...
│   ├── public/              # Statik dosyalar
│   └── package.json
├── backend/                  # .NET Core Web API
│   └── HangiKrediAPI/
│       ├── Controllers/      # API Controller'ları
│       ├── Models/          # Veri modelleri
│       ├── Services/        # İş mantığı servisleri
│       ├── Data/            # Entity Framework context
│       └── ...
└── README.md
```

## 🛠️ Kullanılan Teknolojiler

### Frontend Teknolojileri

- **React 18** - Modern UI framework
- **TypeScript** - Tip güvenliği
- **React Router DOM** - Sayfa yönlendirme
- **Axios** - HTTP istekleri
- **CSS3** - Modern styling
- **LocalStorage** - Kullanıcı verileri
- **PWA** - Progressive Web App özellikleri

### Backend Teknolojileri

- **.NET Core 8.0** - Web API framework
- **Entity Framework Core** - ORM
- **SQL Server LocalDB** - Veritabanı
- **Swagger/OpenAPI** - API dokümantasyonu
- **CORS** - Cross-origin resource sharing

### Geliştirme Araçları

- **Visual Studio Code** - IDE
- **npm** - Node.js paket yöneticisi
- **dotnet CLI** - .NET geliştirme araçları
- **Git** - Versiyon kontrolü

## 🚀 Kurulum ve Çalıştırma

### Ön Gereksinimler

- Node.js 18+
- .NET Core 8.0 SDK
- SQL Server LocalDB (otomatik kurulum)

### 1. Projeyi İndirin

```bash
git clone [repository-url]
cd "HangiKredi Web Page"
```

### 2. Backend Kurulumu

```bash
cd backend/HangiKrediAPI
dotnet restore
dotnet run
```

**Backend URL**: `https://localhost:5266`
**Swagger UI**: `https://localhost:5266/swagger`

### 3. Frontend Kurulumu

```bash
cd frontend
npm install
npm start
```

**Frontend URL**: `http://localhost:3000`

## 📱 Uygulama Sayfaları

### 🏠 Ana Sayfa (`/`)

- Modern hero section
- Kredi türleri navigasyonu
- Öne çıkan özellikler
- Responsive tasarım

### 🧮 Kredi Hesaplama (`/hesapla`)

- Tab'lı kredi türü seçimi
- Tutar ve vade girişi
- Gerçek zamanlı hesaplama
- Sonuç karşılaştırma tablosu
- Önerilen kredi kartları

### 📊 Kredi Türleri (`/kredi-turleri`)

- Detaylı kredi türü bilgileri
- Özellikler ve avantajlar
- Hesaplama sayfasına yönlendirme

### 🔍 Kredi Sorgula (`/sorgula`)

- Gelişmiş filtreleme seçenekleri
- Banka ve kredi türü filtreleme
- Sonuç kartları görünümü

## 🔧 API Endpoints

### Kredi İşlemleri

- `GET /api/kredi` - Tüm kredileri listele
- `GET /api/kredi/{id}` - ID'ye göre kredi getir
- `POST /api/kredi/hesapla` - Kredi hesaplama
- `POST /api/kredi/sorgula` - Kredi sorgulama
- `POST /api/kredi` - Yeni kredi ekle
- `PUT /api/kredi/{id}` - Kredi güncelle
- `DELETE /api/kredi/{id}` - Kredi sil (soft delete)

### Hesaplama Parametreleri

```json
{
  "krediTuru": "İhtiyaç Kredisi",
  "tutar": 100000,
  "vade": 12
}
```

## 💾 Veritabanı

### Kredi Türleri

- **İhtiyaç Kredisi** - 5 banka teklifi
- **Konut Kredisi** - 5 banka teklifi
- **Araç Kredisi** - 5 banka teklifi
- **Kobi Kredisi** - 5 banka teklifi

### Örnek Bankalar

- Garanti BBVA
- İş Bankası
- Yapı Kredi
- Akbank
- Ziraat Bankası
- ING Bank
- Enpara.com
- QNB Finansbank
- VakıfBank
- Halkbank

## 🎨 Tasarım Özellikleri

### Renk Paleti

- **Ana Renk**: Turuncu (`#f97316`)
- **İkincil Renk**: Mavi (`#0ea5e9`)
- **Arka Plan**: Açık gri (`#f8fafc`)
- **Metin**: Koyu gri (`#1e293b`)

### UI Bileşenleri

- Modern gradient header'lar
- Hover efektli butonlar
- Responsive grid layout
- Tab'lı navigasyon
- Karşılaştırma tabloları
- Kredi kartları

## 📊 Özellikler Detayı

### ✅ Tamamlanan Özellikler

- [x] Responsive tasarım
- [x] 4 farklı kredi türü
- [x] 20+ banka teklifi
- [x] Kredi hesaplama algoritması
- [x] Karşılaştırma tablosu
- [x] Filtreleme ve sıralama
- [x] LocalStorage entegrasyonu
- [x] PWA desteği
- [x] Modern UI/UX
- [x] API dokümantasyonu
- [x] Error handling
- [x] Loading states

### 🔄 Mock Data vs Database

- **Geliştirme**: Mock data kullanılıyor
- **Production**: Database entegrasyonu hazır
- **Geçiş**: `src/services/api.ts` dosyasında ayarlanabilir

## 🚀 Deployment

### Frontend Deployment

```bash
cd frontend
npm run build
# build/ klasörü production için hazır
```

### Backend Deployment

```bash
cd backend/HangiKrediAPI
dotnet publish -c Release
# publish/ klasörü production için hazır
```

## 🔧 Geliştirme

### Yeni Kredi Türü Ekleme

1. `backend/Models/Kredi.cs` - Model güncelleme
2. `frontend/src/services/mockData.ts` - Mock data ekleme
3. `frontend/src/components/KrediHesaplama.tsx` - UI güncelleme

### Yeni Banka Ekleme

1. `backend/Data/HangiKrediDbContext.cs` - Seed data ekleme
2. `frontend/src/services/mockData.ts` - Mock data ekleme

### API Geliştirme

1. `backend/Controllers/KrediController.cs` - Endpoint ekleme
2. `backend/Services/KrediHesaplamaService.cs` - İş mantığı
3. `frontend/src/services/api.ts` - Frontend entegrasyonu

## 📝 Lisans

Bu proje eğitim ve demo amaçlı geliştirilmiştir. Ticari kullanım için gerekli lisanslar alınmalıdır.

## 👨‍💻 Geliştirici

**Proje**: HangiKredi Web Sayfası  
**Teknolojiler**: React, TypeScript, .NET Core, Entity Framework  
**Tarih**: 2024  
**Versiyon**: 1.0.0
