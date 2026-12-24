import { ArrowUpRight } from 'lucide-react';
import { ambilDaftarMenu, profil } from '../data/profil';
import { OctagonalStar } from './OctagonalStar';
import { SafeImage } from './SafeImage';

export function Footer() {
  const daftarMenu = ambilDaftarMenu();

  return (
    <footer className="relative overflow-hidden bg-[#1A3A28] text-[#F7F3EA]">
      {/* Ornamen garis bintang segi delapan tipis — hanya di hero dan footer */}
      <OctagonalStar className="pointer-events-none absolute -right-24 -bottom-24 h-[320px] w-[320px] text-[#E6C58B]/14 sm:-right-16 sm:-bottom-20 sm:h-[360px] sm:w-[360px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#F7F3EA]/20 bg-[#F7F3EA]">
              <SafeImage
                asset={profil.foto.logoYayasan}
                hidePlainLabel
                className="h-full w-full object-contain p-0.5"
                containerClassName="h-full w-full rounded-full"
              />
            </div>

            <div>
              <p className="font-serif text-[1.15rem] font-semibold text-[#F7F3EA]">
                {profil.identitas.namaLengkap}
              </p>
              <a
                href={profil.identitas.situsYayasanUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-flex items-center gap-1 text-[13.5px] text-[#E6C58B] hover:text-[#F7F3EA] transition-colors"
              >
                <span>{profil.identitas.situsYayasanLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {daftarMenu.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-[36px] items-center text-sm text-[#F7F3EA]/85 hover:text-[#E6C58B] whitespace-nowrap transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-[#2F4F3C] pt-6">
          <p className="text-[13px] text-[#F7F3EA]/75">
            {profil.identitas.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
