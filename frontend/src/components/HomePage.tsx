import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      {/* Top Banner */}
      <div className="top-banner">
        <div className="top-banner-content">
          <div className="top-banner-left">
            <span className="percent">0%</span>
            <span>90.000 TL'ye varan %0 faiz fırsatı DenizBank'ta!</span>
          </div>
          <div className="top-banner-right">
            <a href="#" className="btn-apply">
              Hemen Başvur
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>
              Hangi<span>Kredi</span>
            </h1>
          </div>
          <nav className="nav">
            <ul>
              <li>
                <Link to="/">Ana Sayfa</Link>
              </li>
              <li>
                <Link to="/kredi-turleri">Kredi Türleri</Link>
              </li>
              <li>
                <Link to="/hesapla">Kredi Hesapla</Link>
              </li>
              <li>
                <Link to="/sorgula">Kredi Sorgula</Link>
              </li>
            </ul>
          </nav>
          <a href="#" className="login-btn">
            Giriş Yap
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>En Uygun Krediyi Bulun</h2>
            <p>
              Türkiye'nin önde gelen bankalarının kredi tekliflerini
              karşılaştırın ve en uygun krediyi seçin.
            </p>
            <div className="hero-buttons">
              <Link to="/hesapla" className="btn btn-primary">
                Kredi Hesapla
              </Link>
              <Link to="/kredi-turleri" className="btn btn-secondary">
                Kredi Türleri
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h3>Neden HangiKredi?</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h4>En Uygun Faiz</h4>
              <p>En düşük faiz oranlarını bulun ve tasarruf edin.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h4>Hızlı Karşılaştırma</h4>
              <p>Saniyeler içinde tüm kredi tekliflerini karşılaştırın.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h4>Güvenli</h4>
              <p>Kişisel bilgileriniz güvende, sadece hesaplama yapın.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h4>Detaylı Analiz</h4>
              <p>Aylık taksit, toplam geri ödeme ve faiz detaylarını görün.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Credit Types */}
      <section className="popular-credits">
        <div className="container">
          <h3>Popüler Kredi Türleri</h3>
          <div className="credit-types-grid">
            <Link
              to="/hesapla?tur=ihtiyac-kredisi"
              className="credit-type-card"
            >
              <h4>İhtiyaç Kredisi</h4>
              <p>Günlük ihtiyaçlarınız için hızlı kredi çözümü</p>
              <span className="credit-link">Hesapla →</span>
            </Link>
            <Link to="/hesapla?tur=konut-kredisi" className="credit-type-card">
              <h4>Konut Kredisi</h4>
              <p>Hayalinizdeki evi almak için uygun kredi seçenekleri</p>
              <span className="credit-link">Hesapla →</span>
            </Link>
            <Link to="/hesapla?tur=arac-kredisi" className="credit-type-card">
              <h4>Araç Kredisi</h4>
              <p>Yeni aracınızı almak için özel kredi teklifleri</p>
              <span className="credit-link">Hesapla →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>HangiKredi</h4>
              <p>En uygun kredi tekliflerini bulmanız için buradayız.</p>
            </div>
            <div className="footer-section">
              <h4>Hızlı Linkler</h4>
              <ul>
                <li>
                  <Link to="/kredi-turleri">Kredi Türleri</Link>
                </li>
                <li>
                  <Link to="/hesapla">Kredi Hesapla</Link>
                </li>
                <li>
                  <Link to="/sorgula">Kredi Sorgula</Link>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>İletişim</h4>
              <p>Email: info@hangikredi.com</p>
              <p>Tel: +90 212 123 45 67</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 HangiKredi. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
