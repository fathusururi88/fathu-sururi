import { ArrowUpRight } from 'lucide-react';
import { profil } from '../data/profil';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function LembagaSection() {
  const sekolahFormal = profil.lembaga.daftar.filter((item) => !item.adalahPesantren);
  const pesantren = profil.lembaga.daftar.find((item) => item.adalahPesantren);

  return (
    <section
      id="lembaga"
      className="border-b border-[#D6CFC1] bg-[#EFEADF]"
    >
      {/* Pembuka lebar penuh: foto upacara di halaman kampus */}
      <div className="w-full overflow-hidden border-b border-[#D6CFC1]">
        <SafeImage
          asset={profil.foto.kampusUpacara}
          className="aspect-[16/9] max-h-[460px] w-full object-cover"
          containerClassName="aspect-[16/9] max-h-[400px] w-full"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <Reveal>
          {/* Kepala bagian dengan logo yayasan */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3.5">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#D6CFC1] bg-[#F7F3EA]">
                  <SafeImage
                    asset={profil.foto.logoYayasan}
                    hidePlainLabel
                    className="h-full w-full object-contain p-0.5"
                    containerClassName="h-full w-full rounded-full"
                  />
                </div>
                <p className="text-[13px] font-medium text-[#8A5510]">
                  Lembaga · Yayasan Al-Iman Linahdlatil Ulama
                </p>
              </div>
              <h2 className="mt-4 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.35rem]">
                {profil.lembaga.judul}
              </h2>
              <p className="mt-4 max-w-[64ch] text-[15.5px] leading-[1.75] text-[#4A544E] sm:text-[16px]">
                {profil.lembaga.pengantar}
              </p>
            </div>

            <a
              href={profil.lembaga.tautanYayasanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#1A3A28]/40 pb-1 text-sm font-medium text-[#1A3A28] whitespace-nowrap self-start hover:border-[#BA7517] hover:text-[#2D5A3D] md:self-end transition-colors"
            >
              <span>{profil.lembaga.tautanYayasanLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Tiga sekolah formal dalam susunan berbingkai garis tipis */}
          <div className="mt-12 grid grid-cols-1 border-t border-[#D6CFC1] md:grid-cols-3 md:divide-x md:divide-[#D6CFC1]">
            {sekolahFormal.map((item, idx) => (
              <article
                key={item.nama}
                className={`flex flex-col justify-between border-b border-[#D6CFC1] py-7 md:py-8 ${
                  idx === 0
                    ? 'md:pr-7'
                    : idx === 1
                      ? 'md:px-7'
                      : 'md:pl-7'
                }`}
              >
                <div>
                  {(item.berdiri || item.akreditasi) && (
                    <p className="text-[13px] font-medium tabular-nums text-[#8A5510]">
                      {[item.berdiri, item.akreditasi].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <h3 className="mt-2 font-serif text-[1.35rem] font-semibold leading-[1.25] text-[#1A3A28]">
                    {item.nama}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#1C231F]/88">
                    {item.deskripsi}
                  </p>
                </div>

                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2D5A3D] hover:text-[#1A3A28] self-start transition-colors"
                >
                  <span>{item.instagramLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          {/* Kartu unggulan Pondok Pesantren Al-Iman beserta foto asrama */}
          {pesantren && (
            <article className="mt-8 grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-[#D6CFC1] bg-[#F7F3EA] lg:grid-cols-12">
              <div className="lg:col-span-6">
                <SafeImage
                  asset={profil.foto.pesantrenAsrama}
                  className="h-full min-h-[240px] w-full object-cover aspect-[16/10] lg:aspect-auto"
                  containerClassName="h-full min-h-[240px] w-full aspect-[16/10] lg:aspect-auto"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <p className="text-[13px] font-medium text-[#8A5510]">
                    Pendidikan kepesantrenan
                  </p>
                  <h3 className="mt-2 font-serif text-[1.6rem] font-semibold leading-[1.2] text-[#1A3A28]">
                    {pesantren.nama}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.75] text-[#1C231F]/90">
                    {pesantren.deskripsi}
                  </p>
                </div>

                <a
                  href={pesantren.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-medium text-[#2D5A3D] hover:text-[#1A3A28] transition-colors"
                >
                  <span>{pesantren.instagramLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          )}

          {/* Garis waktu yayasan */}
          <div className="mt-16 border-t border-[#D6CFC1] pt-12">
            <h3 className="font-serif text-[1.5rem] font-semibold text-[#1A3A28]">
              {profil.lembaga.garisWaktuJudul}
            </h3>

            {/* Mobile: vertikal rapi; Desktop: 5 kolom berurutan dengan satu garis waktu */}
            <ol className="relative mt-8 grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-5">
              {/* Garis penghubung horizontal (desktop) */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden md:block md:absolute md:top-[9px] md:left-0 md:right-0 md:h-[1px] md:bg-[#B8AF9E]"
              />
              {/* Garis penghubung vertikal (ponsel) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 bottom-2 left-[5px] w-[1px] bg-[#B8AF9E] md:hidden"
              />

              {profil.lembaga.garisWaktu.map((tonggak) => (
                <li
                  key={tonggak.tahun}
                  className="relative pl-7 md:pl-0 md:pt-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[5px] left-0 h-[11px] w-[11px] rounded-full border border-[#1A3A28] bg-[#EFEADF] md:top-[4px] md:left-0"
                  />
                  <p className="font-serif text-[1.35rem] font-semibold tabular-nums leading-none text-[#1A3A28]">
                    {tonggak.tahun}
                  </p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A544E]">
                    {tonggak.peristiwa}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
