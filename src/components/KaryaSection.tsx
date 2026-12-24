import { ArrowUpRight } from 'lucide-react';
import { profil } from '../data/profil';
import { Reveal } from './Reveal';

export function KaryaSection() {
  return (
    <section
      id="karya"
      className="border-b border-[#D6CFC1] bg-[#F7F3EA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-[13px] font-medium text-[#8A5510]">Karya</p>
          <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.35rem]">
            {profil.karya.judul}
          </h2>

          {/* Susunan bergaya daftar isi buku */}
          <div className="mt-12 space-y-14">
            {profil.karya.kelompok.map((kelompok, groupIndex) => (
              <div
                key={kelompok.nama}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <p className="text-[13px] font-medium tabular-nums text-[#8A5510]">
                    Bagian {groupIndex + 1}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.45rem] font-semibold text-[#1A3A28]">
                    {kelompok.nama}
                  </h3>
                </div>

                <div className="lg:col-span-8">
                  <ol className="divide-y divide-[#D6CFC1] border-t border-b border-[#D6CFC1]">
                    {kelompok.items.map((item, itemIndex) => (
                      <li
                        key={item.judul}
                        className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <div className="max-w-[60ch]">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <span className="text-xs font-medium tabular-nums text-[#8A5510]">
                              {String(itemIndex + 1).padStart(2, '0')}
                            </span>
                            <h4 className="font-serif text-[1.25rem] font-semibold text-[#1A3A28]">
                              {item.judul}
                            </h4>
                            {item.status && (
                              <span className="text-[12.5px] font-medium text-[#8A5510]">
                                <span aria-hidden="true" className="mr-2 text-[#B8AF9E]">
                                  ·
                                </span>
                                {item.status}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 pl-6 text-[15px] leading-[1.7] text-[#4A544E] sm:pl-7">
                            {item.deskripsi}
                          </p>
                        </div>

                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-6 inline-flex min-h-[40px] shrink-0 items-center gap-1 self-start text-[13.5px] font-medium text-[#2D5A3D] hover:text-[#1A3A28] sm:ml-0 sm:self-baseline whitespace-nowrap transition-colors"
                          >
                            <span>{item.urlLabel ?? 'Kunjungi'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
