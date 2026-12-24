import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { buatTautanWhatsApp, profil } from '../data/profil';
import { OctagonalStar } from './OctagonalStar';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const tautanUndangan = buatTautanWhatsApp(
    profil.kontak.tombolWhatsApp[0].pesan
  );

  return (
    <section
      id="beranda"
      className="relative overflow-x-clip border-b border-[#D6CFC1] bg-[#F7F3EA]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/*
          Urutan ponsel: nama & jabatan dulu -> potret -> penjelasan & tombol.
          Urutan desktop: teks di kiri -> potret besar di kanan yang kakinya menempel garis bawah hero.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Blok 1: Teks kecil + Nama utama */}
          <div className="pt-8 pb-6 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end lg:pt-20 lg:pb-5">
            <p className="text-[13px] font-medium leading-relaxed text-[#8A5510]">
              {profil.hero.teksKecil}
            </p>
            <h1 className="mt-3 font-serif text-[2.25rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A3A28] sm:text-[3rem] lg:text-[3.5rem]">
              {profil.hero.judul}
            </h1>
          </div>

          {/* Blok 2: Potret hero (kanan di desktop, tengah di ponsel) */}
          <div className="relative flex justify-center lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:justify-end lg:self-end">
            <div className="relative flex w-full max-w-[330px] items-end justify-center pt-4 sm:max-w-[380px] lg:max-w-[440px] lg:pt-12">
              {/* Ornamen garis bintang segi delapan tipis di belakang potret */}
              <OctagonalStar className="pointer-events-none absolute top-1/2 left-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-[46%] text-[#BA7517]/32 sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px]" />

              <SafeImage
                asset={profil.foto.potretHero}
                loading="eager"
                fetchPriority="high"
                className="relative z-10 block h-[340px] w-auto max-w-full object-contain object-bottom sm:h-[410px] lg:h-[515px]"
                containerClassName="relative z-10 aspect-[3/4] w-full max-w-[340px] border border-[#D6CFC1] border-b-0"
              />
            </div>
          </div>

          {/* Blok 3: Kalimat utama, penjelasan, dan tombol */}
          <div className="border-t border-[#D6CFC1] pt-6 pb-10 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start lg:border-t-0 lg:pt-0 lg:pb-16">
            <p className="max-w-[28ch] font-serif text-[1.45rem] font-normal leading-[1.32] text-[#1C231F] sm:text-[1.75rem]">
              {profil.hero.kalimatUtama}
            </p>
            <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.75] text-[#4A544E] sm:text-base">
              {profil.hero.penjelasan}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={tautanUndangan}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#1A3A28] px-6 py-3 text-sm font-medium text-[#F7F3EA] whitespace-nowrap hover:bg-[#2D5A3D] transition-colors"
              >
                <span>{profil.hero.tombolUtamaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#tentang"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#1A3A28]/30 bg-transparent px-6 py-3 text-sm font-medium text-[#1A3A28] whitespace-nowrap hover:border-[#1A3A28] hover:bg-[#EFEADF] transition-colors"
              >
                <span>{profil.hero.tombolKeduaLabel}</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
