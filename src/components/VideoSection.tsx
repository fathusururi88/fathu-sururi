import { ArrowUpRight } from 'lucide-react';
import { profil } from '../data/profil';
import { Reveal } from './Reveal';

/**
 * Bagian opsional: hanya tampil bila daftar `video` pada `src/data/profil.ts` terisi.
 */
export function VideoSection() {
  if (profil.video.length === 0) {
    return null;
  }

  return (
    <section
      id="video"
      className="border-b border-[#D6CFC1] bg-[#F7F3EA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-[13px] font-medium text-[#8A5510]">Video</p>
          <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.2rem]">
            Dokumentasi kajian
          </h2>

          <ul className="mt-8 divide-y divide-[#D6CFC1] border-t border-b border-[#D6CFC1]">
            {profil.video.map((item, idx) => (
              <li
                key={`${item.url}-${idx}`}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="font-serif text-[1.25rem] font-semibold text-[#1A3A28]">
                    {item.judul}
                  </h3>
                  {item.keterangan && (
                    <p className="mt-0.5 text-sm text-[#4A544E]">
                      {item.keterangan}
                    </p>
                  )}
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1 text-sm font-medium text-[#2D5A3D] hover:text-[#1A3A28] whitespace-nowrap transition-colors"
                >
                  <span>Tonton</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
