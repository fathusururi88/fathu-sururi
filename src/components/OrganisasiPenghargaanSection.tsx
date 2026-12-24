import { profil } from '../data/profil';
import { Reveal } from './Reveal';

/**
 * Bagian opsional: hanya dirender bila `organisasi` atau `penghargaan`
 * memiliki minimal satu entri pada `src/data/profil.ts`.
 */
export function OrganisasiPenghargaanSection() {
  const adaOrganisasi = profil.organisasi.length > 0;
  const adaPenghargaan = profil.penghargaan.length > 0;

  if (!adaOrganisasi && !adaPenghargaan) {
    return null;
  }

  const hanyaOrganisasi = adaOrganisasi && !adaPenghargaan;

  return (
    <section
      id="kiprah"
      className="border-b border-[#D6CFC1] bg-[#EFEADF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          {hanyaOrganisasi ? (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium text-[#8A5510]">
                  Organisasi
                </p>
                <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.25rem]">
                  Pengalaman organisasi
                </h2>
              </div>

              <ol className="grid grid-cols-1 border-t border-[#D6CFC1] sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
                {profil.organisasi.map((item, idx) => (
                  <li
                    key={`${item.nama}-${idx}`}
                    className="grid grid-cols-[1.75rem_1fr] items-baseline gap-2 border-b border-[#D6CFC1] py-4"
                  >
                    <span className="text-xs font-medium tabular-nums text-[#8A5510]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex flex-col justify-between gap-0.5">
                      <p className="font-serif text-[1.08rem] font-medium leading-[1.4] text-[#1A3A28]">
                        {item.jabatan ? `${item.jabatan} · ${item.nama}` : item.nama}
                      </p>
                      {item.periode && (
                        <span className="text-xs tabular-nums text-[#4A544E]">
                          {item.periode}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              {adaOrganisasi && (
                <div>
                  <p className="text-[13px] font-medium text-[#8A5510]">
                    Organisasi
                  </p>
                  <h2 className="mt-2 font-serif text-[1.65rem] font-semibold text-[#1A3A28]">
                    Pengalaman organisasi
                  </h2>
                  <ol className="mt-6 divide-y divide-[#D6CFC1] border-t border-b border-[#D6CFC1]">
                    {profil.organisasi.map((item, idx) => (
                      <li
                        key={`${item.nama}-${idx}`}
                        className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                      >
                        <div>
                          <p className="font-serif text-[17px] font-medium text-[#1A3A28]">
                            {item.jabatan
                              ? `${item.jabatan} · ${item.nama}`
                              : item.nama}
                          </p>
                        </div>
                        {item.periode && (
                          <span className="text-sm tabular-nums text-[#8A5510] shrink-0">
                            {item.periode}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {adaPenghargaan && (
                <div>
                  <p className="text-[13px] font-medium text-[#8A5510]">
                    Penghargaan
                  </p>
                  <h2 className="mt-2 font-serif text-[1.65rem] font-semibold text-[#1A3A28]">
                    Penghargaan dan pelatihan
                  </h2>
                  <ul className="mt-6 divide-y divide-[#D6CFC1] border-t border-b border-[#D6CFC1]">
                    {profil.penghargaan.map((item, idx) => (
                      <li
                        key={`${item.nama}-${idx}`}
                        className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                      >
                        <div>
                          <p className="font-serif text-[17px] font-medium text-[#1A3A28]">
                            {item.nama}
                          </p>
                          <p className="text-sm text-[#4A544E]">{item.pemberi}</p>
                        </div>
                        <span className="text-sm tabular-nums text-[#8A5510] shrink-0">
                          {item.tahun}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
