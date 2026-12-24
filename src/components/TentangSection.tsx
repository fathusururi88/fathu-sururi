import { profil } from '../data/profil';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function TentangSection() {
  return (
    <section
      id="tentang"
      className="border-b border-[#D6CFC1] bg-[#F7F3EA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Kolom baca utama */}
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#8A5510]">Tentang</p>
              <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.35rem]">
                {profil.tentang.judul}
              </h2>

              <div className="mt-7 space-y-5 max-w-[65ch] text-[15.5px] leading-[1.8] text-[#1C231F]/90 sm:text-[16px]">
                {profil.tentang.paragraf.map((paragraf, index) => (
                  <p key={index}>{paragraf}</p>
                ))}
              </div>
            </div>

            {/* Kolom pendamping: foto masjid/kampus & sisipan Akar keilmuan */}
            <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-8">
              <figure>
                <div className="overflow-hidden rounded-sm border border-[#D6CFC1]">
                  <SafeImage
                    asset={profil.foto.kampusMasjid}
                    className="aspect-[4/3] w-full object-cover"
                    containerClassName="aspect-[4/3] w-full"
                  />
                </div>
                <figcaption className="mt-2 font-serif text-[13px] italic text-[#4A544E]">
                  Masjid dan gedung kampus Yayasan Al-Iman Linahdlatil Ulama
                </figcaption>
              </figure>

              <aside
                aria-label={profil.tentang.sisipanJudul}
                className="rounded-sm border border-[#D6CFC1] bg-[#EFEADF] p-6"
              >
                <p className="text-[13px] font-semibold text-[#8A5510]">
                  {profil.tentang.sisipanJudul}
                </p>
                <p className="mt-2 font-serif text-[16px] leading-[1.65] text-[#1C231F]">
                  {profil.tentang.sisipanIsi}
                </p>
              </aside>
            </div>
          </div>

          {/* Fakta ringkas sebagai daftar definisi bergaris tipis */}
          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#D6CFC1] pt-8 sm:grid-cols-3 sm:gap-8">
            {profil.tentang.faktaRingkas.map((fakta) => (
              <div key={fakta.label}>
                <dt className="text-[13px] font-medium text-[#8A5510]">
                  {fakta.label}
                </dt>
                <dd className="mt-1.5 font-serif text-[17px] leading-[1.5] text-[#1A3A28]">
                  {fakta.nilai}
                </dd>
              </div>
            ))}
          </dl>

          {/* Riwayat pendidikan (hanya tampil bila daftar diisi di src/data/profil.ts) */}
          {profil.pendidikan.length > 0 && (
            <div id="pendidikan" className="mt-14 border-t border-[#D6CFC1] pt-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <p className="text-[13px] font-medium text-[#8A5510]">
                    Pendidikan
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.5rem] font-semibold text-[#1A3A28]">
                    Riwayat pendidikan
                  </h3>
                </div>

                <ol className="relative divide-y divide-[#D6CFC1] border-t border-b border-[#D6CFC1] lg:col-span-8">
                  {profil.pendidikan.map((item, idx) => (
                    <li
                      key={`${item.institusi}-${idx}`}
                      className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 py-4 sm:grid-cols-12 sm:gap-5"
                    >
                      <span className="text-sm font-medium tabular-nums text-[#8A5510] sm:col-span-3">
                        {item.periode ?? String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="sm:col-span-9">
                        <p className="font-serif text-[1.125rem] font-medium leading-[1.35] text-[#1A3A28]">
                          {item.institusi}
                        </p>
                        {item.program && (
                          <p className="mt-0.5 text-sm text-[#4A544E]">
                            {item.program}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
