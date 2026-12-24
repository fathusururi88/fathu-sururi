import { ArrowUpRight } from 'lucide-react';
import { buatTautanWhatsApp, profil } from '../data/profil';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function KontakSection() {
  return (
    <section
      id="kontak"
      className="bg-[#EFEADF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Identitas & potret persegi */}
            <div className="lg:col-span-5">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:flex-col lg:items-start">
                <div className="h-32 w-32 shrink-0 overflow-hidden rounded-sm border border-[#D6CFC1] bg-[#DDE5DC] sm:h-36 sm:w-36 lg:h-44 lg:w-44">
                  <SafeImage
                    asset={profil.foto.potretKotak}
                    className="h-full w-full object-cover object-top"
                    containerClassName="h-full w-full"
                  />
                </div>

                <div>
                  <p className="text-[13px] font-medium text-[#8A5510]">Kontak</p>
                  <h2 className="mt-1.5 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.25rem]">
                    {profil.kontak.judul}
                  </h2>
                  <p className="mt-3 max-w-[44ch] text-[15.5px] leading-[1.7] text-[#4A544E]">
                    {profil.kontak.teks}
                  </p>
                </div>
              </div>
            </div>

            {/* Rincian kontak & tiga tombol WhatsApp */}
            <div className="border-t border-[#D6CFC1] pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <dl className="space-y-6">
                <div>
                  <dt className="text-[13px] font-medium text-[#8A5510]">
                    WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`https://wa.me/${profil.identitas.whatsappNomorE164}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-[1.45rem] font-semibold tabular-nums text-[#1A3A28] hover:text-[#2D5A3D] transition-colors"
                    >
                      {profil.identitas.whatsappNomorTampil}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-[13px] font-medium text-[#8A5510]">
                    Alamat
                  </dt>
                  <dd className="mt-1 max-w-[52ch] text-[15.5px] leading-[1.75] text-[#1C231F]/90">
                    {profil.identitas.alamat}
                  </dd>
                </div>
              </dl>

              <div className="mt-9 border-t border-[#D6CFC1] pt-7">
                <p className="text-[13px] font-medium text-[#4A544E]">
                  Pilih keperluan pesan WhatsApp
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {profil.kontak.tombolWhatsApp.map((tombol, index) => (
                    <a
                      key={tombol.label}
                      href={buatTautanWhatsApp(tombol.pesan)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                        index === 0
                          ? 'bg-[#1A3A28] text-[#F7F3EA] hover:bg-[#2D5A3D]'
                          : 'border border-[#1A3A28]/35 bg-[#F7F3EA] text-[#1A3A28] hover:border-[#1A3A28] hover:bg-[#DDE5DC]/40'
                      }`}
                    >
                      <span>{tombol.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
