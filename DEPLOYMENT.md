 # Deployment Rehberi

Bu doküman, HangiKredi Web Sayfası projesinin production ortamına nasıl deploy edileceğini açıklar.

## 🚀 Production Deployment

### Frontend Deployment

#### 1. Build Oluşturma

bash
cd frontend
npm install
npm run build


#### 2. Static Hosting (Netlify/Vercel)

bash
# Netlify CLI ile
netlify deploy --dir=build --prod

# Vercel CLI ile
vercel --prod


#### 3. Traditional Hosting

- build/ klasörünü web sunucusuna yükleyin
- Apache/Nginx konfigürasyonu yapın

### Backend Deployment

#### 1. Publish Oluşturma

bash
cd backend/HangiKrediAPI
dotnet publish -c Release -o ./publish


#### 2. Azure App Service

bash
# Azure CLI ile
az webapp deployment source config-zip --resource-group <resource-group> --name <app-name> --src publish.zip


#### 3. Docker Deployment

dockerfile
# Dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["HangiKrediAPI.csproj", "./"]
RUN dotnet restore "HangiKrediAPI.csproj"
COPY . .
RUN dotnet build "HangiKrediAPI.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "HangiKrediAPI.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "HangiKrediAPI.dll"]


## 🔧 Environment Configuration

### Frontend Environment Variables

env
REACT_APP_API_BASE_URL=https://your-api-domain.com/api
REACT_APP_ENVIRONMENT=production


### Backend Environment Variables

env
ConnectionStrings__DefaultConnection=Server=your-server;Database=HangiKrediDB;Trusted_Connection=true;
ASPNETCORE_ENVIRONMENT=Production
ASPNETCORE_URLS=https://+:443;http://+:80


## 📊 Database Setup

### SQL Server Production

sql
-- Database oluşturma
CREATE DATABASE HangiKrediDB;
GO

-- Migration çalıştırma
dotnet ef database update


### Connection String

json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=your-server;Database=HangiKrediDB;User Id=your-user;Password=your-password;TrustServerCertificate=true;"
  }
}


## 🔒 Security Configuration

### HTTPS Setup

bash
# SSL sertifikası yükleme
dotnet dev-certs https --trust


### CORS Configuration

csharp
// Program.cs
builder.Services.AddCors(options =>
{
    options.AddPolicy("ProductionPolicy", policy =>
    {
        policy.WithOrigins("https://your-frontend-domain.com")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});


## 📈 Performance Optimization

### Frontend Optimization

bash
# Bundle analizi
npm run build -- --analyze

# Compression
npm install compression-webpack-plugin


### Backend Optimization

csharp
// Program.cs
builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
    options.Providers.Add<BrotliCompressionProvider>();
    options.Providers.Add<GzipCompressionProvider>();
});


## 🔍 Monitoring & Logging

### Application Insights

csharp
// Program.cs
builder.Services.AddApplicationInsightsTelemetry();


### Logging Configuration

json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  }
}


## 🚨 Error Handling

### Global Exception Handler

csharp
app.UseExceptionHandler("/Error");
app.UseStatusCodePagesWithReExecute("/Error/{0}");


### Health Checks

csharp
builder.Services.AddHealthChecks();
app.MapHealthChecks("/health");


## 📱 PWA Configuration

### Service Worker

javascript
// public/sw.js
const CACHE_NAME = "hangikredi-v1";
const urlsToCache = ["/", "/static/js/bundle.js", "/static/css/main.css"];


### Manifest

json
{
  "name": "HangiKredi Web Sayfası",
  "short_name": "HangiKredi",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#f97316",
  "background_color": "#ffffff"
}


## 🔄 CI/CD Pipeline

### GitHub Actions

yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "18"
      - run: cd frontend && npm install && npm run build
      - run: cd frontend && npm run deploy

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-dotnet@v1
        with:
          dotnet-version: "8.0.x"
      - run: cd backend/HangiKrediAPI && dotnet publish -c Release
      - run: cd backend/HangiKrediAPI && dotnet deploy


## 📋 Deployment Checklist

### Pre-Deployment

- [ ] Environment variables ayarlandı
- [ ] Database migration'ları hazır
- [ ] SSL sertifikaları yüklendi
- [ ] CORS ayarları yapıldı
- [ ] Error handling test edildi
- [ ] Performance testleri yapıldı

### Post-Deployment

- [ ] Health check endpoint'leri test edildi
- [ ] API endpoint'leri çalışıyor
- [ ] Frontend build başarılı
- [ ] Database bağlantısı aktif
- [ ] Monitoring aktif
- [ ] Backup stratejisi hazır

## 🆘 Troubleshooting

### Common Issues

1. *CORS Errors*: CORS policy'yi kontrol edin
2. *Database Connection*: Connection string'i doğrulayın
3. *Build Failures*: Node.js ve .NET versiyonlarını kontrol edin
4. *SSL Issues*: Sertifika yollarını kontrol edin

### Support

- Log dosyalarını kontrol edin
- Application Insights kullanın
- Health check endpoint'lerini test edin
