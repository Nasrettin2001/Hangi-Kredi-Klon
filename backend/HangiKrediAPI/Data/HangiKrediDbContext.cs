using Microsoft.EntityFrameworkCore;
using HangiKrediAPI.Models;

namespace HangiKrediAPI.Data
{
    public class HangiKrediDbContext : DbContext
    {
        public HangiKrediDbContext(DbContextOptions<HangiKrediDbContext> options) : base(options)
        {
        }

        public DbSet<Kredi> Krediler { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Kredi entity konfigürasyonu
            modelBuilder.Entity<Kredi>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.BankaAdi).IsRequired().HasMaxLength(100);
                entity.Property(e => e.KrediTuru).IsRequired().HasMaxLength(100);
                entity.Property(e => e.FaizOrani).HasColumnType("decimal(5,2)");
                entity.Property(e => e.MinimumTutar).HasColumnType("decimal(18,2)");
                entity.Property(e => e.MaksimumTutar).HasColumnType("decimal(18,2)");
                entity.Property(e => e.Aciklama).HasMaxLength(500);
            });

            // Seed data
            SeedData(modelBuilder);
        }

        private void SeedData(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Kredi>().HasData(
                new Kredi
                {
                    Id = 1,
                    BankaAdi = "Garanti BBVA",
                    KrediTuru = "İhtiyaç Kredisi",
                    FaizOrani = 2.99m,
                    MinimumTutar = 5000m,
                    MaksimumTutar = 500000m,
                    MinimumVade = 3,
                    MaksimumVade = 60,
                    Aciklama = "Garanti BBVA İhtiyaç Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 2,
                    BankaAdi = "İş Bankası",
                    KrediTuru = "İhtiyaç Kredisi",
                    FaizOrani = 3.15m,
                    MinimumTutar = 10000m,
                    MaksimumTutar = 300000m,
                    MinimumVade = 6,
                    MaksimumVade = 48,
                    Aciklama = "İş Bankası İhtiyaç Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 3,
                    BankaAdi = "Yapı Kredi",
                    KrediTuru = "İhtiyaç Kredisi",
                    FaizOrani = 3.25m,
                    MinimumTutar = 5000m,
                    MaksimumTutar = 400000m,
                    MinimumVade = 3,
                    MaksimumVade = 60,
                    Aciklama = "Yapı Kredi İhtiyaç Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 4,
                    BankaAdi = "Akbank",
                    KrediTuru = "İhtiyaç Kredisi",
                    FaizOrani = 3.10m,
                    MinimumTutar = 10000m,
                    MaksimumTutar = 350000m,
                    MinimumVade = 6,
                    MaksimumVade = 48,
                    Aciklama = "Akbank İhtiyaç Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 5,
                    BankaAdi = "Ziraat Bankası",
                    KrediTuru = "İhtiyaç Kredisi",
                    FaizOrani = 3.45m,
                    MinimumTutar = 5000m,
                    MaksimumTutar = 250000m,
                    MinimumVade = 3,
                    MaksimumVade = 36,
                    Aciklama = "Ziraat Bankası İhtiyaç Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 6,
                    BankaAdi = "Garanti BBVA",
                    KrediTuru = "Konut Kredisi",
                    FaizOrani = 1.89m,
                    MinimumTutar = 100000m,
                    MaksimumTutar = 2000000m,
                    MinimumVade = 12,
                    MaksimumVade = 120,
                    Aciklama = "Garanti BBVA Konut Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 7,
                    BankaAdi = "İş Bankası",
                    KrediTuru = "Konut Kredisi",
                    FaizOrani = 1.95m,
                    MinimumTutar = 150000m,
                    MaksimumTutar = 2500000m,
                    MinimumVade = 12,
                    MaksimumVade = 120,
                    Aciklama = "İş Bankası Konut Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 8,
                    BankaAdi = "Yapı Kredi",
                    KrediTuru = "Araç Kredisi",
                    FaizOrani = 2.15m,
                    MinimumTutar = 25000m,
                    MaksimumTutar = 500000m,
                    MinimumVade = 12,
                    MaksimumVade = 60,
                    Aciklama = "Yapı Kredi Araç Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                },
                new Kredi
                {
                    Id = 9,
                    BankaAdi = "Akbank",
                    KrediTuru = "Araç Kredisi",
                    FaizOrani = 2.25m,
                    MinimumTutar = 30000m,
                    MaksimumTutar = 400000m,
                    MinimumVade = 12,
                    MaksimumVade = 48,
                    Aciklama = "Akbank Araç Kredisi",
                    Aktif = true,
                    OlusturmaTarihi = DateTime.Now
                }
            );
        }
    }
} 