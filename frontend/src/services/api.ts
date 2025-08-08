import axios from "axios";

const API_BASE_URL = "http://localhost:5266/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface Kredi {
  id: number;
  bankaAdi: string;
  krediTuru: string;
  faizOrani: number;
  minimumTutar: number;
  maksimumTutar: number;
  minimumVade: number;
  maksimumVade: number;
  aciklama?: string;
  aktif: boolean;
  olusturmaTarihi: string;
}

export interface KrediHesaplamaDto {
  tutar: number;
  vade: number;
  krediTuru: string;
}

export interface KrediHesaplamaSonucDto {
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

export interface KrediSorgulamaDto {
  minTutar?: number;
  maxTutar?: number;
  minVade?: number;
  maxVade?: number;
  krediTuru?: string;
  bankaAdi?: string;
}

export const krediApi = {
  // Tüm kredileri getir
  getKrediler: async (): Promise<Kredi[]> => {
    const response = await api.get("/kredi");
    return response.data;
  },

  // ID'ye göre kredi getir
  getKredi: async (id: number): Promise<Kredi> => {
    const response = await api.get(`/kredi/${id}`);
    return response.data;
  },

  // Kredi hesaplama
  hesaplaKredi: async (
    hesaplamaDto: KrediHesaplamaDto
  ): Promise<KrediHesaplamaSonucDto[]> => {
    const response = await api.post("/kredi/hesapla", hesaplamaDto);
    return response.data;
  },

  // Kredi sorgulama
  sorgulaKrediler: async (
    sorgulamaDto: KrediSorgulamaDto
  ): Promise<Kredi[]> => {
    const response = await api.post("/kredi/sorgula", sorgulamaDto);
    return response.data;
  },

  // Yeni kredi ekle
  postKredi: async (
    kredi: Omit<Kredi, "id" | "olusturmaTarihi">
  ): Promise<Kredi> => {
    const response = await api.post("/kredi", kredi);
    return response.data;
  },

  // Kredi güncelle
  putKredi: async (id: number, kredi: Kredi): Promise<void> => {
    await api.put(`/kredi/${id}`, kredi);
  },

  // Kredi sil
  deleteKredi: async (id: number): Promise<void> => {
    await api.delete(`/kredi/${id}`);
  },
};
