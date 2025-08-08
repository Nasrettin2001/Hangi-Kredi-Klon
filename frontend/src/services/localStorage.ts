export interface KrediHesaplamaGecmisi {
  id: string;
  tarih: string;
  krediTuru: string;
  tutar: number;
  vade: number;
  sonuclar: any[];
}

export interface KullaniciTercihleri {
  tema: "light" | "dark" | "auto";
  favoriBankalar: string[];
  sonKrediTuru: string;
  sonTutar: number;
  sonVade: number;
}

class LocalStorageService {
  private readonly GECMIS_KEY = "kredi_hesaplama_gecmisi";
  private readonly TERCIHLER_KEY = "kullanici_tercihleri";
  private readonly MAX_GECMIS = 10;

  // Kredi hesaplama geçmişini kaydet
  saveHesaplamaGecmisi(gecmis: KrediHesaplamaGecmisi): void {
    try {
      const mevcutGecmis = this.getHesaplamaGecmisi();
      const yeniGecmis = [gecmis, ...mevcutGecmis].slice(0, this.MAX_GECMIS);
      localStorage.setItem(this.GECMIS_KEY, JSON.stringify(yeniGecmis));
    } catch (error) {
      console.error("Geçmiş kaydedilemedi:", error);
    }
  }

  // Kredi hesaplama geçmişini getir
  getHesaplamaGecmisi(): KrediHesaplamaGecmisi[] {
    try {
      const gecmis = localStorage.getItem(this.GECMIS_KEY);
      return gecmis ? JSON.parse(gecmis) : [];
    } catch (error) {
      console.error("Geçmiş yüklenemedi:", error);
      return [];
    }
  }

  // Geçmişi temizle
  clearHesaplamaGecmisi(): void {
    try {
      localStorage.removeItem(this.GECMIS_KEY);
    } catch (error) {
      console.error("Geçmiş temizlenemedi:", error);
    }
  }

  // Kullanıcı tercihlerini kaydet
  saveKullaniciTercihleri(tercihler: Partial<KullaniciTercihleri>): void {
    try {
      const mevcutTercihler = this.getKullaniciTercihleri();
      const yeniTercihler = { ...mevcutTercihler, ...tercihler };
      localStorage.setItem(this.TERCIHLER_KEY, JSON.stringify(yeniTercihler));
    } catch (error) {
      console.error("Tercihler kaydedilemedi:", error);
    }
  }

  // Kullanıcı tercihlerini getir
  getKullaniciTercihleri(): KullaniciTercihleri {
    try {
      const tercihler = localStorage.getItem(this.TERCIHLER_KEY);
      const varsayilanTercihler: KullaniciTercihleri = {
        tema: "auto",
        favoriBankalar: [],
        sonKrediTuru: "İhtiyaç Kredisi",
        sonTutar: 100000,
        sonVade: 12,
      };
      return tercihler
        ? { ...varsayilanTercihler, ...JSON.parse(tercihler) }
        : varsayilanTercihler;
    } catch (error) {
      console.error("Tercihler yüklenemedi:", error);
      return {
        tema: "auto",
        favoriBankalar: [],
        sonKrediTuru: "İhtiyaç Kredisi",
        sonTutar: 100000,
        sonVade: 12,
      };
    }
  }

  // Favori banka ekle/çıkar
  toggleFavoriBanka(bankaAdi: string): void {
    try {
      const tercihler = this.getKullaniciTercihleri();
      const favoriBankalar = tercihler.favoriBankalar;

      if (favoriBankalar.includes(bankaAdi)) {
        tercihler.favoriBankalar = favoriBankalar.filter((b) => b !== bankaAdi);
      } else {
        tercihler.favoriBankalar = [...favoriBankalar, bankaAdi];
      }

      this.saveKullaniciTercihleri(tercihler);
    } catch (error) {
      console.error("Favori banka güncellenemedi:", error);
    }
  }

  // Favori banka mı kontrol et
  isFavoriBanka(bankaAdi: string): boolean {
    try {
      const tercihler = this.getKullaniciTercihleri();
      return tercihler.favoriBankalar.includes(bankaAdi);
    } catch (error) {
      console.error("Favori banka kontrolü yapılamadı:", error);
      return false;
    }
  }

  // Son hesaplama bilgilerini kaydet
  saveSonHesaplama(krediTuru: string, tutar: number, vade: number): void {
    try {
      this.saveKullaniciTercihleri({
        sonKrediTuru: krediTuru,
        sonTutar: tutar,
        sonVade: vade,
      });
    } catch (error) {
      console.error("Son hesaplama kaydedilemedi:", error);
    }
  }

  // Tema tercihini kaydet
  saveTema(tema: "light" | "dark" | "auto"): void {
    try {
      this.saveKullaniciTercihleri({ tema });
    } catch (error) {
      console.error("Tema kaydedilemedi:", error);
    }
  }

  // LocalStorage desteği kontrol et
  isSupported(): boolean {
    try {
      const test = "test";
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (error) {
      return false;
    }
  }
}

export const localStorageService = new LocalStorageService();
