using HangiKrediAPI.Models;

namespace HangiKrediAPI.Services
{
    public class KrediHesaplamaService
    {
        public KrediHesaplamaSonucDto HesaplaKredi(Kredi kredi, decimal tutar, int vade)
        {
            // Aylık faiz oranı (yıllık faiz / 12)
            decimal aylikFaizOrani = kredi.FaizOrani / 100 / 12;
            
            // Aylık taksit hesaplama formülü
            // PMT = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
            // P: Ana para, r: Aylık faiz oranı, n: Vade sayısı
            
            decimal payda = (decimal)(Math.Pow((double)(1 + aylikFaizOrani), vade) - 1);
            decimal pay = tutar * aylikFaizOrani * (decimal)Math.Pow((double)(1 + aylikFaizOrani), vade);
            
            decimal aylikTaksit = pay / payda;
            
            // Toplam geri ödeme
            decimal toplamGeriOdeme = aylikTaksit * vade;
            
            // Toplam faiz
            decimal toplamFaiz = toplamGeriOdeme - tutar;
            
            return new KrediHesaplamaSonucDto
            {
                KrediId = kredi.Id,
                BankaAdi = kredi.BankaAdi,
                KrediTuru = kredi.KrediTuru,
                FaizOrani = kredi.FaizOrani,
                AylikTaksit = Math.Round(aylikTaksit, 2),
                ToplamGeriOdeme = Math.Round(toplamGeriOdeme, 2),
                ToplamFaiz = Math.Round(toplamFaiz, 2),
                Vade = vade,
                Tutar = tutar
            };
        }
        
        public List<KrediHesaplamaSonucDto> HesaplaKrediler(List<Kredi> krediler, decimal tutar, int vade)
        {
            var sonuclar = new List<KrediHesaplamaSonucDto>();
            
            foreach (var kredi in krediler)
            {
                // Kredi koşullarını kontrol et
                if (tutar >= kredi.MinimumTutar && 
                    tutar <= kredi.MaksimumTutar && 
                    vade >= kredi.MinimumVade && 
                    vade <= kredi.MaksimumVade)
                {
                    var sonuc = HesaplaKredi(kredi, tutar, vade);
                    sonuclar.Add(sonuc);
                }
            }
            
            // Aylık taksite göre sırala (en düşükten en yükseğe)
            return sonuclar.OrderBy(s => s.AylikTaksit).ToList();
        }
    }
} 