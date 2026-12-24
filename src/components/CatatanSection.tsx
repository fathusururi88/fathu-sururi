import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { profil } from '../data/profil';
import { Reveal } from './Reveal';

export function CatatanSection() {
  const [idTerbuka, setIdTerbuka] = useState<string>(profil.catatan.daftar[0]?.id ?? '');

  const toggleCatatan = (id: string) => {
    setIdTerbuka((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="catatan"
      className="border-b border-[#D6CFC1] bg-[#EFEADF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-[#8A5510]">Catatan</p>
              <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.35rem]">
                {profil.catatan.judul}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#D6CFC1] border-t border-b border-[#D6CFC1]">
                {profil.catatan.daftar.map((catatan) => {
                  const terbuka = idTerbuka === catatan.id;
                  const panelId = `panel-catatan-${catatan.id}`;
                  const buttonId = `tombol-catatan-${catatan.id}`;

                  return (
                    <article key={catatan.id}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={terbuka}
                          aria-controls={panelId}
                          onClick={() => toggleCatatan(catatan.id)}
                          className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#2D5A3D]"
                        >
                          <span className="flex items-baseline gap-3.5">
                            <span className="text-xs font-medium text-[#8A5510]">
                              {catatan.kode}.
                            </span>
                            <span className="font-serif text-[1.25rem] font-semibold leading-[1.3] text-[#1A3A28] sm:text-[1.4rem]">
                              {catatan.judul}
                            </span>
                          </span>

                          <span
                            aria-hidden="true"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#1A3A28]"
                          >
                            {terbuka ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        data-open={terbuka ? 'true' : 'false'}
                        className="accordion-panel"
                      >
                        <div>
                          <p className="max-w-[65ch] pb-6 pl-7 text-[15.5px] leading-[1.85] text-[#1C231F]/90 sm:text-[16px]">
                            {catatan.isi}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
