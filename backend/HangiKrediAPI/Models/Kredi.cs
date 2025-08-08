using System.ComponentModel.DataAnnotations;

namespace HangiKrediAPI.Models
{
    public class Kredi
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string BankaAdi { get; set; } = string.Empty;
        
        [Required]
        [StringLength(100)]
        public string KrediTuru { get; set; } = string.Empty;
        
        [Required]
        public decimal FaizOrani { get; set; }
        
        [Required]
        public decimal MinimumTutar { get; set; }
        
        [Required]
        public decimal MaksimumTutar { get; set; }
        
        [Required]
        public int MinimumVade { get; set; }
        
        [Required]
        public int MaksimumVade { get; set; }
        
        public string? Aciklama { get; set; }
        
        public bool Aktif { get; set; } = true;
        
        public DateTime OlusturmaTarihi { get; set; } = DateTime.Now;
    }
} 