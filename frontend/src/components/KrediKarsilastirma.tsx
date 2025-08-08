import React, { useState } from "react";
import { MockKrediHesaplamaSonuc } from "../services/mockData";
import Navbar from "./Navbar";
import "./KrediKarsilastirma.css";

interface KrediKarsilastirmaProps {
  sonuclar: MockKrediHesaplamaSonuc[];
}

const KrediKarsilastirma: React.FC<KrediKarsilastirmaProps> = ({
  sonuclar,
}) => {
  const [sortBy, setSortBy] = useState<
    "faizOrani" | "aylikTaksit" | "toplamFaiz"
  >("faizOrani");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const formatPara = (amount: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(amount);
  };

  const handleSort = (field: "faizOrani" | "aylikTaksit" | "toplamFaiz") => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const sortedSonuclar = [...sonuclar].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];

    if (sortOrder === "asc") {
      return aValue - bValue;
    } else {
      return bValue - aValue;
    }
  });

  const getSortClass = (field: string) => {
    if (sortBy !== field) return "sortable";
    return `sortable sort-${sortOrder}`;
  };

  if (sonuclar.length === 0) {
    return (
      <div className="kredi-karsilastirma">
        <div className="karsilastirma-container">
          <div className="bos-karsilastirma">
            <p>Karşılaştırılacak kredi sonucu bulunamadı.</p>
          </div>
        </div>
      </div>
    );
  }

  const enDusukFaiz = Math.min(...sortedSonuclar.map((s) => s.faizOrani));
  const enUygunKredi = sortedSonuclar.reduce((min, current) => {
    return current.aylikTaksit < min.aylikTaksit ? current : min;
  });

  return (
    <div className="kredi-karsilastirma">
      <div className="karsilastirma-container">
        <div className="karsilastirma-header">
          <h2>Kredi Karşılaştırma Tablosu</h2>
          <p>En uygun kredi tekliflerini karşılaştırın</p>
        </div>

        <div className="karsilastirma-table">
          <div className="table-header">
            <h3>Kredi Teklifleri</h3>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Banka</th>
                  <th
                    className={getSortClass("faizOrani")}
                    onClick={() => handleSort("faizOrani")}
                  >
                    Faiz Oranı
                  </th>
                  <th
                    className={getSortClass("aylikTaksit")}
                    onClick={() => handleSort("aylikTaksit")}
                  >
                    Aylık Taksit
                  </th>
                  <th
                    className={getSortClass("toplamFaiz")}
                    onClick={() => handleSort("toplamFaiz")}
                  >
                    Toplam Faiz
                  </th>
                  <th>Toplam Geri Ödeme</th>
                  <th>İşlem</th>
                </tr>
              </thead>
              <tbody>
                {sortedSonuclar.map((sonuc) => (
                  <tr key={sonuc.krediId}>
                    <td>
                      <div className="banka-info">
                        <div className="banka-logo">
                          {sonuc.bankaAdi.charAt(0)}
                        </div>
                        <div className="banka-detay">
                          <h4>{sonuc.bankaAdi}</h4>
                          <p>{sonuc.krediTuru}</p>
                        </div>
                      </div>
                      {sonuc.krediId === enUygunKredi.krediId && (
                        <span className="badge badge-en-uygun">En Uygun</span>
                      )}
                      {sonuc.faizOrani === enDusukFaiz && (
                        <span className="badge badge-en-dusuk-faiz">
                          En Düşük Faiz
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="faiz-orani">
                        %{sonuc.faizOrani.toFixed(2)}
                      </div>
                    </td>
                    <td>
                      <div className="tutar">
                        {formatPara(sonuc.aylikTaksit)}
                      </div>
                      <div className="tutar-kucuk">aylık</div>
                    </td>
                    <td>
                      <div className="tutar">
                        {formatPara(sonuc.toplamFaiz)}
                      </div>
                    </td>
                    <td>
                      <div className="tutar">
                        {formatPara(sonuc.toplamGeriOdeme)}
                      </div>
                    </td>
                    <td>
                      <a href="#" className="basvur-btn">
                        Başvur
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KrediKarsilastirma;
