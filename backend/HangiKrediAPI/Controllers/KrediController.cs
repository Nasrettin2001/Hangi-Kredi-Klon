using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HangiKrediAPI.Data;
using HangiKrediAPI.Models;
using HangiKrediAPI.Services;

namespace HangiKrediAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class KrediController : ControllerBase
    {
        private readonly HangiKrediDbContext _context;
        private readonly KrediHesaplamaService _hesaplamaService;

        public KrediController(HangiKrediDbContext context, KrediHesaplamaService hesaplamaService)
        {
            _context = context;
            _hesaplamaService = hesaplamaService;
        }

        // Tüm kredileri getir
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Kredi>>> GetKrediler()
        {
            return await _context.Krediler.Where(k => k.Aktif).ToListAsync();
        }

        // ID'ye göre kredi getir
        [HttpGet("{id}")]
        public async Task<ActionResult<Kredi>> GetKredi(int id)
        {
            var kredi = await _context.Krediler.FindAsync(id);

            if (kredi == null)
            {
                return NotFound();
            }

            return kredi;
        }

        // Kredi hesaplama
        [HttpPost("hesapla")]
        public async Task<ActionResult<List<KrediHesaplamaSonucDto>>> HesaplaKredi([FromBody] KrediHesaplamaDto hesaplamaDto)
        {
            if (hesaplamaDto.Tutar <= 0 || hesaplamaDto.Vade <= 0)
            {
                return BadRequest("Tutar ve vade pozitif olmalıdır.");
            }

            var krediler = await _context.Krediler
                .Where(k => k.Aktif && k.KrediTuru.ToLower() == hesaplamaDto.KrediTuru.ToLower())
                .ToListAsync();

            if (!krediler.Any())
            {
                return NotFound("Belirtilen kredi türünde aktif kredi bulunamadı.");
            }

            var sonuclar = _hesaplamaService.HesaplaKrediler(krediler, hesaplamaDto.Tutar, hesaplamaDto.Vade);

            return Ok(sonuclar);
        }

        // Kredi sorgulama
        [HttpPost("sorgula")]
        public async Task<ActionResult<List<Kredi>>> SorgulaKrediler([FromBody] KrediSorgulamaDto sorgulamaDto)
        {
            var query = _context.Krediler.Where(k => k.Aktif);

            if (!string.IsNullOrEmpty(sorgulamaDto.KrediTuru))
            {
                query = query.Where(k => k.KrediTuru.Contains(sorgulamaDto.KrediTuru));
            }

            if (!string.IsNullOrEmpty(sorgulamaDto.BankaAdi))
            {
                query = query.Where(k => k.BankaAdi.Contains(sorgulamaDto.BankaAdi));
            }

            if (sorgulamaDto.MinTutar.HasValue)
            {
                query = query.Where(k => k.MaksimumTutar >= sorgulamaDto.MinTutar.Value);
            }

            if (sorgulamaDto.MaxTutar.HasValue)
            {
                query = query.Where(k => k.MinimumTutar <= sorgulamaDto.MaxTutar.Value);
            }

            if (sorgulamaDto.MinVade.HasValue)
            {
                query = query.Where(k => k.MaksimumVade >= sorgulamaDto.MinVade.Value);
            }

            if (sorgulamaDto.MaxVade.HasValue)
            {
                query = query.Where(k => k.MinimumVade <= sorgulamaDto.MaxVade.Value);
            }

            var krediler = await query.ToListAsync();
            return Ok(krediler);
        }

        // Yeni kredi ekle
        [HttpPost]
        public async Task<ActionResult<Kredi>> PostKredi(Kredi kredi)
        {
            _context.Krediler.Add(kredi);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetKredi), new { id = kredi.Id }, kredi);
        }

        // Kredi güncelle
        [HttpPut("{id}")]
        public async Task<IActionResult> PutKredi(int id, Kredi kredi)
        {
            if (id != kredi.Id)
            {
                return BadRequest();
            }

            _context.Entry(kredi).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!KrediExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // Kredi sil (soft delete)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteKredi(int id)
        {
            var kredi = await _context.Krediler.FindAsync(id);
            if (kredi == null)
            {
                return NotFound();
            }

            kredi.Aktif = false;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool KrediExists(int id)
        {
            return _context.Krediler.Any(e => e.Id == id);
        }
    }
} 