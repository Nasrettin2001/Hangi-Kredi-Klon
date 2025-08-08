import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  hesaplaKrediMock,
  MockKrediHesaplamaSonuc,
} from "../services/mockData";
import { localStorageService } from "../services/localStorage";
import Navbar from "./Navbar";
import KrediKarsilastirma from "./KrediKarsilastirma";
import "./KrediHesaplama.css";

const KrediHesaplama: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [tutar, setTutar] = useState<string>("100000");
  const [vade, setVade] = useState<string>("12");
  const [krediTuru, setKrediTuru] = useState<string>("İhtiyaç Kredisi");
  const [sonuclar, setSonuclar] = useState<MockKrediHesaplamaSonuc[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // URL'den parametreleri al ve localStorage'dan tercihleri yükle
  useEffect(() => {
    const tur = searchParams.get("tur");
    if (tur) {
      setKrediTuru(
        tur === "ihtiyac-kredisi"
          ? "İhtiyaç Kredisi"
          : tur === "konut-kredisi"
          ? "Konut Kredisi"
          : tur === "arac-kredisi"
          ? "Araç Kredisi"
          : "İhtiyaç Kredisi"
      );
    } else {
      // LocalStorage'dan son tercihleri yükle
      const tercihler = localStorageService.getKullaniciTercihleri();
      setKrediTuru(tercihler.sonKrediTuru);
      setTutar(tercihler.sonTutar.toString());
      setVade(tercihler.sonVade.toString());
    }
  }, [searchParams]);

  const hesaplaKredi = async () => {
    const tutarNum = parseFloat(tutar);
    const vadeNum = parseInt(vade);

    if (isNaN(tutarNum) || isNaN(vadeNum) || tutarNum <= 0 || vadeNum <= 0) {
      setError("Lütfen geçerli tutar ve vade giriniz.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Mock data kullanarak hesaplama
      const sonuclar = hesaplaKrediMock(krediTuru, tutarNum, vadeNum);
      setSonuclar(sonuclar);

      if (sonuclar.length === 0) {
        setError("Bu kredi türü için hesaplama yapılamıyor.");
      } else {
        // LocalStorage'a kaydet
        localStorageService.saveSonHesaplama(krediTuru, tutarNum, vadeNum);
        localStorageService.saveHesaplamaGecmisi({
          id: Date.now().toString(),
          tarih: new Date().toISOString(),
          krediTuru,
          tutar: tutarNum,
          vade: vadeNum,
          sonuclar,
        });
      }
    } catch (err) {
      setError(
        "Kredi hesaplama sırasında bir hata oluştu. Lütfen tekrar deneyin."
      );
      console.error("Kredi hesaplama hatası:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatPara = (amount: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(amount);
  };

  const handleKrediTuruChange = (yeniKrediTuru: string) => {
    setKrediTuru(yeniKrediTuru);
    setSonuclar([]); // Kredi türü değişince sonuçları temizle
  };

  const krediTurleri = [
    { id: "ihtiyac", ad: "İhtiyaç", value: "İhtiyaç Kredisi" },
    { id: "konut", ad: "Konut", value: "Konut Kredisi" },
    { id: "arac", ad: "Taşıt", value: "Araç Kredisi" },
    { id: "kobi", ad: "Kobi", value: "Kobi Kredisi" },
  ];

  return (
    <div className="kredi-hesaplama">
      <Navbar />
      <div className="container">
        <div className="hesaplama-header">
          <h1>{krediTuru}</h1>
          <p>
            Avantajlı faiz oranları ile {krediTuru.toLowerCase()} hesaplamak ve
            bankalara tüketici kredisi başvurusunda bulunmak Hangikredi.com'da
            güvenli ve ücretsiz!
          </p>
        </div>

        <div className="hesaplama-form">
          {/* Kredi Türü Tab'ları */}
          <div className="kredi-turleri-tabs">
            {krediTurleri.map((tur) => (
              <button
                key={tur.id}
                className={`tab-button ${
                  krediTuru === tur.value ? "active" : ""
                }`}
                onClick={() => handleKrediTuruChange(tur.value)}
              >
                {tur.ad}
              </button>
            ))}
          </div>

          {/* Hesaplama Formu */}
          <div className="form-content">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="tutar">Kredi Tutarı</label>
                <input
                  type="text"
                  id="tutar"
                  value={tutar}
                  onChange={(e) =>
                    setTutar(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  placeholder="Kredi tutarını girin"
                />
                <div className="input-hint">TL</div>
              </div>
              <div className="form-group">
                <label htmlFor="vade">Kredi Vadesi</label>
                <select
                  id="vade"
                  value={vade}
                  onChange={(e) => setVade(e.target.value)}
                >
                  <option value="12">12 Ay</option>
                  <option value="24">24 Ay</option>
                  <option value="36">36 Ay</option>
                  <option value="48">48 Ay</option>
                  <option value="60">60 Ay</option>
                </select>
              </div>
              <div className="form-group">
                <button
                  className="hesapla-btn"
                  onClick={hesaplaKredi}
                  disabled={loading}
                >
                  {loading ? "Hesaplanıyor..." : "Hesapla"}
                </button>
              </div>
            </div>

            {/* Son Hesaplamalar */}
            <div className="son-hesaplamalar">
              <span>Son Hesaplamalarınız:</span>
              {(() => {
                const gecmis = localStorageService.getHesaplamaGecmisi();
                if (gecmis.length > 0) {
                  const sonHesaplama = gecmis[0];
                  return (
                    <a href="#" className="son-hesaplama-link">
                      {formatPara(sonHesaplama.tutar)} - {sonHesaplama.vade} Ay
                    </a>
                  );
                }
                return (
                  <a href="#" className="son-hesaplama-link">
                    50.000 TL - 12 Ay
                  </a>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Hata Mesajı */}
        {error && <div className="error-message">{error}</div>}

        {/* Sonuçlar */}
        {sonuclar.length > 0 && (
          <div className="sonuclar">
            <h2>
              {formatPara(parseFloat(tutar))} {vade} Ay Vadeli {krediTuru} Faiz
              Oranları
            </h2>
            <p>
              En uygun kredi tekliflerini karşılaştırın ve size en uygun olanını
              seçin.
            </p>
            <KrediKarsilastirma sonuclar={sonuclar} />
          </div>
        )}

        {/* Önerilen Krediler */}
        {sonuclar.length > 0 && (
          <div className="onerilen-krediler">
            <h3>Tavsiye Ettiğimiz {krediTuru}/Finansmanları</h3>
            <div className="kredi-kartlari">
                             <div className="kredi-kart">
                 <div className="kart-badge">Yeni Müşterilere Özel</div>
                 <h4>100.000 TL'ye Varan Kredi Fırsatı!</h4>
                 <div className="banka-logo">
                   <span className="banka-icon">🏦</span>
                   <span className="banka-name">Akbank</span>
                 </div>
                 <p>%2,09 faizli, 12 ay vadeli</p>
                 <button className="basvur-btn">Hemen Başvur</button>
               </div>
               <div className="kredi-kart">
                 <div className="kart-badge">Yeni Müşterilere Özel</div>
                 <h4>55.000 TL'ye Varan Nakit Fırsatı!</h4>
                 <div className="banka-logo">
                   <span className="banka-icon">🏦</span>
                   <span className="banka-name">İş Bankası</span>
                 </div>
                 <p>İşCep'ten İş Bankalı olanlara</p>
                 <button className="basvur-btn">Hemen Başvur</button>
               </div>
               <div className="kredi-kart">
                 <div className="kart-badge">Yeni Müşterilere Özel</div>
                 <h4>ING'den 50.000 TL'ye varan Nakit Fırsatı!</h4>
                 <div className="banka-logo">
                   <span className="banka-icon">🏦</span>
                   <span className="banka-name">ING Bank</span>
                 </div>
                 <p>İlk kez ING'li olanlara özel</p>
                 <button className="basvur-btn">Hemen Başvur</button>
               </div>
               <div className="kredi-kart">
                 <div className="kart-badge">Yeni Müşterilere Özel</div>
                 <h4>60.000 TL'ye Kadar %0 Faizli Kredi Fırsatı!</h4>
                 <div className="banka-logo">
                   <span className="banka-icon">🏦</span>
                   <span className="banka-name">Enpara.com</span>
                 </div>
                 <p>%0 faizli krediniz Enpara.com'da!</p>
                 <button className="basvur-btn">Hemen Başvur</button>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KrediHesaplama;
