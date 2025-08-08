import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import "./KrediTurleri.css";

const KrediTurleri: React.FC = () => {
  const krediTurleri = [
    {
      id: "ihtiyac-kredisi",
      baslik: "İhtiyaç Kredisi",
      aciklama: "Günlük ihtiyaçlarınız için hızlı ve kolay kredi çözümü",
      ozellikler: [
        "Hızlı başvuru süreci",
        "Esnek vade seçenekleri",
        "Düşük faiz oranları",
        "Minimum belge gereksinimi",
      ],
      minTutar: "1.000 TL",
      maxTutar: "100.000 TL",
      minVade: "3 ay",
      maxVade: "36 ay",
      ornekFaiz: "%2.50 - %4.50",
      icon: "💰",
    },
    {
      id: "konut-kredisi",
      baslik: "Konut Kredisi",
      aciklama: "Hayalinizdeki evi almak için uygun kredi seçenekleri",
      ozellikler: [
        "Uzun vadeli ödeme imkanı",
        "Düşük faiz oranları",
        "Konut ipoteği ile güvenli",
        "Erken ödeme imkanı",
      ],
      minTutar: "50.000 TL",
      maxTutar: "5.000.000 TL",
      minVade: "12 ay",
      maxVade: "120 ay",
      ornekFaiz: "%1.80 - %3.20",
      icon: "🏠",
    },
    {
      id: "arac-kredisi",
      baslik: "Araç Kredisi",
      aciklama: "Yeni veya ikinci el araç alımı için özel kredi seçenekleri",
      ozellikler: [
        "Araç ipoteği ile güvenli",
        "Hızlı onay süreci",
        "Esnek ödeme planı",
        "Sigorta dahil seçenekler",
      ],
      minTutar: "10.000 TL",
      maxTutar: "1.000.000 TL",
      minVade: "6 ay",
      maxVade: "60 ay",
      ornekFaiz: "%2.20 - %4.00",
      icon: "🚗",
    },
    {
      id: "ticari-kredi",
      baslik: "Ticari Kredi",
      aciklama: "İşletmenizi büyütmek için iş kredisi çözümleri",
      ozellikler: [
        "Yüksek kredi limitleri",
        "İşletme odaklı şartlar",
        "Esnek geri ödeme",
        "Özel ticari faiz oranları",
      ],
      minTutar: "25.000 TL",
      maxTutar: "10.000.000 TL",
      minVade: "6 ay",
      maxVade: "84 ay",
      ornekFaiz: "%2.80 - %5.50",
      icon: "🏢",
    },
    {
      id: "egitim-kredisi",
      baslik: "Eğitim Kredisi",
      aciklama: "Eğitim masraflarınız için özel kredi seçenekleri",
      ozellikler: [
        "Öğrenci dostu şartlar",
        "Eğitim sonrası ödeme",
        "Düşük faiz oranları",
        "Esnek vade seçenekleri",
      ],
      minTutar: "5.000 TL",
      maxTutar: "500.000 TL",
      minVade: "12 ay",
      maxVade: "72 ay",
      ornekFaiz: "%2.00 - %4.20",
      icon: "🎓",
    },
    {
      id: "tatile-kredi",
      baslik: "Tatil Kredisi",
      aciklama: "Hayalinizdeki tatili gerçekleştirmek için kredi seçenekleri",
      ozellikler: [
        "Hızlı onay süreci",
        "Esnek ödeme planı",
        "Düşük faiz oranları",
        "Minimum belge gereksinimi",
      ],
      minTutar: "2.000 TL",
      maxTutar: "200.000 TL",
      minVade: "3 ay",
      maxVade: "48 ay",
      ornekFaiz: "%2.80 - %4.80",
      icon: "✈️",
    },
  ];

  return (
    <div className="kredi-turleri">
      <Navbar />
      <div className="container">
        <div className="turleri-header">
          <h1>Kredi Türleri</h1>
          <p>
            İhtiyacınıza en uygun kredi türünü seçin ve hemen hesaplama yapın
          </p>
        </div>

        <div className="turleri-grid">
          {krediTurleri.map((tur) => (
            <div key={tur.id} className="tur-card">
              <div className="tur-icon">{tur.icon}</div>
              <h3>{tur.baslik}</h3>
              <p className="tur-aciklama">{tur.aciklama}</p>

              <div className="tur-ozellikler">
                <h4>Özellikler:</h4>
                <ul>
                  {tur.ozellikler.map((ozellik, index) => (
                    <li key={index}>{ozellik}</li>
                  ))}
                </ul>
              </div>

              <div className="tur-detaylar">
                <div className="detay-item">
                  <span className="label">Kredi Tutarı:</span>
                  <span className="value">
                    {tur.minTutar} - {tur.maxTutar}
                  </span>
                </div>
                <div className="detay-item">
                  <span className="label">Vade:</span>
                  <span className="value">
                    {tur.minVade} - {tur.maxVade}
                  </span>
                </div>
                <div className="detay-item">
                  <span className="label">Faiz Oranı:</span>
                  <span className="value">{tur.ornekFaiz}</span>
                </div>
              </div>

              <Link to={`/hesapla?tur=${tur.id}`} className="hesapla-link">
                Bu Kredi Türünde Hesapla
              </Link>
            </div>
          ))}
        </div>

        <div className="bilgilendirme">
          <h3>Kredi Seçerken Dikkat Edilmesi Gerekenler</h3>
          <div className="bilgi-grid">
            <div className="bilgi-item">
              <h4>💰 Faiz Oranı</h4>
              <p>En düşük faiz oranını değil, toplam maliyeti hesaplayın.</p>
            </div>
            <div className="bilgi-item">
              <h4>📅 Vade</h4>
              <p>
                Bütçenize uygun vade seçin, çok uzun vadeler toplam maliyeti
                artırır.
              </p>
            </div>
            <div className="bilgi-item">
              <h4>📋 Şartlar</h4>
              <p>Kredi şartlarını ve gizli maliyetleri mutlaka okuyun.</p>
            </div>
            <div className="bilgi-item">
              <h4>⚡ Hızlı Karar</h4>
              <p>Kredi tekliflerini karşılaştırın ve en uygun olanı seçin.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KrediTurleri;
