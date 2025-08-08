namespace HangiKrediAPI.Models
{
    public class KrediHesaplamaDto
    {
        public decimal Tutar { get; set; }
        public int Vade { get; set; }
        public string KrediTuru { get; set; } = string.Empty;
    }

    public class KrediHesaplamaSonucDto
    {
        public int KrediId { get; set; }
        public string BankaAdi { get; set; } = string.Empty;
        public string KrediTuru { get; set; } = string.Empty;
        public decimal FaizOrani { get; set; }
        public decimal AylikTaksit { get; set; }
        public decimal ToplamGeriOdeme { get; set; }
        public decimal ToplamFaiz { get; set; }
        public int Vade { get; set; }
        public decimal Tutar { get; set; }
    }

    public class KrediSorgulamaDto
    {
        public decimal? MinTutar { get; set; }
        public decimal? MaxTutar { get; set; }
        public int? MinVade { get; set; }
        public int? MaxVade { get; set; }
        public string? KrediTuru { get; set; }
        public string? BankaAdi { get; set; }
    }
} 