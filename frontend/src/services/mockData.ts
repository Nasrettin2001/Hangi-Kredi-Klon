export interface MockKrediHesaplamaSonuc {
  krediId: number;
  bankaAdi: string;
  krediTuru: string;
  faizOrani: number;
  aylikTaksit: number;
  toplamGeriOdeme: number;
  toplamFaiz: number;
  vade: number;
  tutar: number;
}

export const mockKrediVerileri = {
  "İhtiyaç Kredisi": [
    {
      krediId: 1,
      bankaAdi: "Garanti BBVA",
      krediTuru: "İhtiyaç Kredisi",
      faizOrani: 2.99,
      aylikTaksit: 9500,
      toplamGeriOdeme: 114000,
      toplamFaiz: 14000,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 2,
      bankaAdi: "İş Bankası",
      krediTuru: "İhtiyaç Kredisi",
      faizOrani: 3.15,
      aylikTaksit: 9700,
      toplamGeriOdeme: 116400,
      toplamFaiz: 16400,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 3,
      bankaAdi: "Yapı Kredi",
      krediTuru: "İhtiyaç Kredisi",
      faizOrani: 3.25,
      aylikTaksit: 9800,
      toplamGeriOdeme: 117600,
      toplamFaiz: 17600,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 4,
      bankaAdi: "Akbank",
      krediTuru: "İhtiyaç Kredisi",
      faizOrani: 3.1,
      aylikTaksit: 9600,
      toplamGeriOdeme: 115200,
      toplamFaiz: 15200,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 5,
      bankaAdi: "Ziraat Bankası",
      krediTuru: "İhtiyaç Kredisi",
      faizOrani: 3.45,
      aylikTaksit: 9900,
      toplamGeriOdeme: 118800,
      toplamFaiz: 18800,
      vade: 12,
      tutar: 100000,
    },
  ],
  "Konut Kredisi": [
    {
      krediId: 6,
      bankaAdi: "Garanti BBVA",
      krediTuru: "Konut Kredisi",
      faizOrani: 1.89,
      aylikTaksit: 9200,
      toplamGeriOdeme: 110400,
      toplamFaiz: 10400,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 7,
      bankaAdi: "İş Bankası",
      krediTuru: "Konut Kredisi",
      faizOrani: 1.95,
      aylikTaksit: 9250,
      toplamGeriOdeme: 111000,
      toplamFaiz: 11000,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 8,
      bankaAdi: "Yapı Kredi",
      krediTuru: "Konut Kredisi",
      faizOrani: 2.05,
      aylikTaksit: 9300,
      toplamGeriOdeme: 111600,
      toplamFaiz: 11600,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 9,
      bankaAdi: "VakıfBank",
      krediTuru: "Konut Kredisi",
      faizOrani: 1.92,
      aylikTaksit: 9220,
      toplamGeriOdeme: 110640,
      toplamFaiz: 10640,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 10,
      bankaAdi: "Halkbank",
      krediTuru: "Konut Kredisi",
      faizOrani: 2.12,
      aylikTaksit: 9350,
      toplamGeriOdeme: 112200,
      toplamFaiz: 12200,
      vade: 12,
      tutar: 100000,
    },
  ],
  "Araç Kredisi": [
    {
      krediId: 11,
      bankaAdi: "Garanti BBVA",
      krediTuru: "Araç Kredisi",
      faizOrani: 2.45,
      aylikTaksit: 9100,
      toplamGeriOdeme: 109200,
      toplamFaiz: 9200,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 12,
      bankaAdi: "İş Bankası",
      krediTuru: "Araç Kredisi",
      faizOrani: 2.55,
      aylikTaksit: 9150,
      toplamGeriOdeme: 109800,
      toplamFaiz: 9800,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 13,
      bankaAdi: "Yapı Kredi",
      krediTuru: "Araç Kredisi",
      faizOrani: 2.65,
      aylikTaksit: 9200,
      toplamGeriOdeme: 110400,
      toplamFaiz: 10400,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 14,
      bankaAdi: "Akbank",
      krediTuru: "Araç Kredisi",
      faizOrani: 2.75,
      aylikTaksit: 9250,
      toplamGeriOdeme: 111000,
      toplamFaiz: 11000,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 15,
      bankaAdi: "Ziraat Bankası",
      krediTuru: "Araç Kredisi",
      faizOrani: 2.85,
      aylikTaksit: 9300,
      toplamGeriOdeme: 111600,
      toplamFaiz: 11600,
      vade: 12,
      tutar: 100000,
    },
  ],
  "Kobi Kredisi": [
    {
      krediId: 16,
      bankaAdi: "Garanti BBVA",
      krediTuru: "Kobi Kredisi",
      faizOrani: 1.75,
      aylikTaksit: 8900,
      toplamGeriOdeme: 106800,
      toplamFaiz: 6800,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 17,
      bankaAdi: "İş Bankası",
      krediTuru: "Kobi Kredisi",
      faizOrani: 1.85,
      aylikTaksit: 8950,
      toplamGeriOdeme: 107400,
      toplamFaiz: 7400,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 18,
      bankaAdi: "Yapı Kredi",
      krediTuru: "Kobi Kredisi",
      faizOrani: 1.95,
      aylikTaksit: 9000,
      toplamGeriOdeme: 108000,
      toplamFaiz: 8000,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 19,
      bankaAdi: "Akbank",
      krediTuru: "Kobi Kredisi",
      faizOrani: 2.05,
      aylikTaksit: 9050,
      toplamGeriOdeme: 108600,
      toplamFaiz: 8600,
      vade: 12,
      tutar: 100000,
    },
    {
      krediId: 20,
      bankaAdi: "Ziraat Bankası",
      krediTuru: "Kobi Kredisi",
      faizOrani: 2.15,
      aylikTaksit: 9100,
      toplamGeriOdeme: 109200,
      toplamFaiz: 9200,
      vade: 12,
      tutar: 100000,
    },
  ],
};

export const hesaplaKrediMock = (
  krediTuru: string,
  tutar: number,
  vade: number
): MockKrediHesaplamaSonuc[] => {
  const krediler =
    mockKrediVerileri[krediTuru as keyof typeof mockKrediVerileri];

  if (!krediler) {
    return [];
  }

  // Basit hesaplama: Tutar ve vadeye göre orantılı hesaplama
  return krediler.map((kredi) => {
    const oran = tutar / 100000; // 100.000 TL'ye göre oran
    const vadeOrani = vade / 12; // 12 aya göre oran

    return {
      ...kredi,
      tutar: tutar,
      vade: vade,
      aylikTaksit: Math.round(kredi.aylikTaksit * oran * vadeOrani),
      toplamGeriOdeme: Math.round(kredi.toplamGeriOdeme * oran * vadeOrani),
      toplamFaiz: Math.round(kredi.toplamFaiz * oran * vadeOrani),
    };
  });
};
