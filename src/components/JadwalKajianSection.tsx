import { ambilJadwalKajianAktif } from '../data/profil';
import { Reveal } from './Reveal';

/**
 * Bagian opsional: hanya tampil bila ada jadwal kajian yang tanggalnya
 * hari ini atau belum lewat pada `src/data/profil.ts`.
 */
export function JadwalKajianSection() {
  const jadwalAktif = ambilJadwalKajianAktif();

  if (jadwalAktif.length === 0) {
    return null;
  }

  return (
    <section
      id="jadwal"
      className="border-b border-[#D6CFC1] bg-[#EFEADF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-[13px] font-medium text-[#8A5510]">Jadwal</p>
          <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.2rem]">
            Jadwal kajian
          </h2>

          <ol className="mt-8 divide-y divide-[#D6CFC1] border-t border-b border-[#D6CFC1]">
            {jadwalAktif.map((item, idx) => (
              <li
                key={`${item.tanggalIso}-${idx}`}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="sm:col-span-4">
                  <p className="text-sm font-semibold tabular-nums text-[#8A5510]">
                    {item.hariTanggal}
                  </p>
                  <p className="text-sm tabular-nums text-[#4A544E]">
                    {item.jam} WIB
                  </p>
                </div>
                <div className="sm:col-span-8">
                  <p className="font-serif text-[1.25rem] font-semibold text-[#1A3A28]">
                    {item.tema}
                  </p>
                  <p className="mt-0.5 text-sm text-[#4A544E]">{item.tempat}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
