import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import {
  hesaplaKrediMock,
  MockKrediHesaplamaSonuc,
} from "../services/mockData";
import "./KrediSorgula.css";

const KrediSorgula: React.FC = () => {
  const [filtreler, setFiltreler] = useState({
    krediTuru: "",
    minTutar: "",
    maxTutar: "",
    minVade: "",
    maxVade: "",
    maxFaiz: "",
    bankaAdi: "",
  });

  const [sonuclar, setSonuclar] = useState<MockKrediHesaplamaSonuc[]>([]);
  const [loading, setLoading] = useState(false);
  const [tumKrediler, setTumKrediler] = useState<MockKrediHesaplamaSonuc[]>([]);

  // Tüm kredi verilerini yükle
  useEffect(() => {
    const krediTurleri = [
      "İhtiyaç Kredisi",
      "Konut Kredisi",
      "Araç Kredisi",
      "Kobi Kredisi",
    ];
    const ornekTutar = 100000;
    const ornekVade = 12;

    let tumVeriler: MockKrediHesaplamaSonuc[] = [];

    krediTurleri.forEach((tur) => {
      const turVerileri = hesaplaKrediMock(tur, ornekTutar, ornekVade);
      tumVeriler = [...tumVeriler, ...turVerileri];
    });

    setTumKrediler(tumVeriler);
    setSonuclar(tumVeriler);
  }, []);

  const handleFiltreDegisikligi = (field: string, value: string) => {
    setFiltreler((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSorgula = () => {
    setLoading(true);

    // Filtreleme işlemi
    let filtrelenmisKrediler = tumKrediler;

    if (filtreler.krediTuru) {
      filtrelenmisKrediler = filtrelenmisKrediler.filter(
        (kredi) => kredi.krediTuru === filtreler.krediTuru
      );
    }

    if (filtreler.minTutar) {
      const minTutar = parseFloat(filtreler.minTutar);
      filtrelenmisKrediler = filtrelenmisKrediler.filter(
        (kredi) => kredi.tutar >= minTutar
      );
    }

    if (filtreler.maxTutar) {
      const maxTutar = parseFloat(filtreler.maxTutar);
      filtrelenmisKrediler = filtrelenmisKrediler.filter(
        (kredi) => kredi.tutar <= maxTutar
      );
    }

    if (filtreler.minVade) {
      const minVade = parseInt(filtreler.minVade);
      filtrelenmisKrediler = filtrelenmisKrediler.filter(
        (kredi) => kredi.vade >= minVade
      );
    }

    if (filtreler.maxVade) {
      const maxVade = parseInt(filtreler.maxVade);
      filtrelenmisKrediler = filtrelenmisKrediler.filter(
        (kredi) => kredi.vade <= maxVade
      );
    }

    if (filtreler.maxFaiz) {
      const maxFaiz = parseFloat(filtreler.maxFaiz);
      filtrelenmisKrediler = filtrelenmisKrediler.filter(
        (kredi) => kredi.faizOrani <= maxFaiz
      );
    }

    if (filtreler.bankaAdi) {
      filtrelenmisKrediler = filtrelenmisKrediler.filter((kredi) =>
        kredi.bankaAdi.toLowerCase().includes(filtreler.bankaAdi.toLowerCase())
      );
    }

    setTimeout(() => {
      setSonuclar(filtrelenmisKrediler);
      setLoading(false);
    }, 500);
  };

  const handleTemizle = () => {
    setFiltreler({
      krediTuru: "",
      minTutar: "",
      maxTutar: "",
      minVade: "",
      maxVade: "",
      maxFaiz: "",
      bankaAdi: "",
    });
    setSonuclar(tumKrediler);
  };

  const formatPara = (amount: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(amount);
  };

  const benzersizBankalar = Array.from(
    new Set(tumKrediler.map((k) => k.bankaAdi))
  ).sort();
  const benzersizKrediTurleri = Array.from(
    new Set(tumKrediler.map((k) => k.krediTuru))
  ).sort();

  return (
    <div className="kredi-sorgula">
      <Navbar />
      <div className="container">
        <div className="sorgula-header">
          <h1>Kredi Sorgula</h1>
          <p>Kredi tekliflerini filtreleyerek size en uygun olanları bulun</p>
        </div>

        <div className="sorgula-form">
          <div className="filtreler-grid">
            <div className="filtre-grup">
              <label htmlFor="krediTuru">Kredi Türü</label>
              <select
                id="krediTuru"
                value={filtreler.krediTuru}
                onChange={(e) =>
                  handleFiltreDegisikligi("krediTuru", e.target.value)
                }
              >
                <option value="">Tüm Kredi Türleri</option>
                {benzersizKrediTurleri.map((tur) => (
                  <option key={tur} value={tur}>
                    {tur}
                  </option>
                ))}
              </select>
            </div>

            <div className="filtre-grup">
              <label htmlFor="bankaAdi">Banka</label>
              <select
                id="bankaAdi"
                value={filtreler.bankaAdi}
                onChange={(e) =>
                  handleFiltreDegisikligi("bankaAdi", e.target.value)
                }
              >
                <option value="">Tüm Bankalar</option>
                {benzersizBankalar.map((banka) => (
                  <option key={banka} value={banka}>
                    {banka}
                  </option>
                ))}
              </select>
            </div>

            <div className="filtre-grup">
              <label htmlFor="minTutar">Minimum Tutar (TL)</label>
              <input
                type="number"
                id="minTutar"
                value={filtreler.minTutar}
                onChange={(e) =>
                  handleFiltreDegisikligi("minTutar", e.target.value)
                }
                placeholder="Min tutar"
              />
            </div>

            <div className="filtre-grup">
              <label htmlFor="maxTutar">Maksimum Tutar (TL)</label>
              <input
                type="number"
                id="maxTutar"
                value={filtreler.maxTutar}
                onChange={(e) =>
                  handleFiltreDegisikligi("maxTutar", e.target.value)
                }
                placeholder="Max tutar"
              />
            </div>

            <div className="filtre-grup">
              <label htmlFor="minVade">Minimum Vade (Ay)</label>
              <input
                type="number"
                id="minVade"
                value={filtreler.minVade}
                onChange={(e) =>
                  handleFiltreDegisikligi("minVade", e.target.value)
                }
                placeholder="Min vade"
              />
            </div>

            <div className="filtre-grup">
              <label htmlFor="maxVade">Maksimum Vade (Ay)</label>
              <input
                type="number"
                id="maxVade"
                value={filtreler.maxVade}
                onChange={(e) =>
                  handleFiltreDegisikligi("maxVade", e.target.value)
                }
                placeholder="Max vade"
              />
            </div>

            <div className="filtre-grup">
              <label htmlFor="maxFaiz">Maksimum Faiz Oranı (%)</label>
              <input
                type="number"
                id="maxFaiz"
                value={filtreler.maxFaiz}
                onChange={(e) =>
                  handleFiltreDegisikligi("maxFaiz", e.target.value)
                }
                placeholder="Max faiz"
                step="0.1"
              />
            </div>
          </div>

          <div className="filtre-butonlar">
            <button
              className="sorgula-btn"
              onClick={handleSorgula}
              disabled={loading}
            >
              {loading ? "Sorgulanıyor..." : "Sorgula"}
            </button>
            <button className="temizle-btn" onClick={handleTemizle}>
              Filtreleri Temizle
            </button>
          </div>
        </div>

        <div className="sonuclar-bilgi">
          <h3>Sorgu Sonuçları</h3>
          <p>{sonuclar.length} kredi teklifi bulundu</p>
        </div>

        {sonuclar.length > 0 && (
          <div className="sonuclar-grid">
            {sonuclar.map((kredi, index) => (
              <div key={`${kredi.krediId}-${index}`} className="sonuc-card">
                <div className="kredi-baslik">
                  <h4>{kredi.bankaAdi}</h4>
                  <span className="kredi-tur">{kredi.krediTuru}</span>
                </div>

                <div className="kredi-detaylar">
                  <div className="detay-satir">
                    <span className="label">Faiz Oranı:</span>
                    <span className="value faiz">
                      %{kredi.faizOrani.toFixed(2)}
                    </span>
                  </div>
                  <div className="detay-satir">
                    <span className="label">Kredi Tutarı:</span>
                    <span className="value">{formatPara(kredi.tutar)}</span>
                  </div>
                  <div className="detay-satir">
                    <span className="label">Vade:</span>
                    <span className="value">{kredi.vade} ay</span>
                  </div>
                  <div className="detay-satir">
                    <span className="label">Aylık Taksit:</span>
                    <span className="value">
                      {formatPara(kredi.aylikTaksit)}
                    </span>
                  </div>
                  <div className="detay-satir">
                    <span className="label">Toplam Geri Ödeme:</span>
                    <span className="value">
                      {formatPara(kredi.toplamGeriOdeme)}
                    </span>
                  </div>
                  <div className="detay-satir">
                    <span className="label">Toplam Faiz:</span>
                    <span className="value faiz-toplam">
                      {formatPara(kredi.toplamFaiz)}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/hesapla?tur=${kredi.krediTuru
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="detay-link"
                >
                  Detaylı Hesapla
                </Link>
              </div>
            ))}
          </div>
        )}

        {sonuclar.length === 0 && !loading && (
          <div className="bos-sonuc">
            <p>Arama kriterlerinize uygun kredi teklifi bulunamadı.</p>
            <p>Filtrelerinizi değiştirerek tekrar deneyin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KrediSorgula;
