import { profil } from '../data/profil';
import { Reveal } from './Reveal';

export function GagasanSection() {
  return (
    <section
      id="gagasan"
      className="bg-[#1A3A28] py-16 text-[#F7F3EA] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#E6C58B]">
            Gagasan
          </p>
          <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#F7F3EA] sm:text-[2.35rem]">
            {profil.gagasan.judul}
          </h2>

          {/* Kutipan utama bergaya cetak buku */}
          <blockquote className="mt-10 border-t border-b border-[#2F4F3C] py-9 sm:py-12">
            <p className="max-w-4xl font-serif text-[1.5rem] font-normal italic leading-[1.45] text-[#F7F3EA] sm:text-[2.05rem]">
              &ldquo;{profil.gagasan.kutipan}&rdquo;
            </p>
            <footer className="mt-5 text-[14px] font-medium text-[#E6C58B]">
              {profil.gagasan.kutipanKeterangan}
            </footer>
          </blockquote>

          {/* Ayat Al-Qur'an */}
          <div className="mx-auto mt-12 max-w-3xl text-center">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-[#F7F3EA]"
            >
              {profil.gagasan.ayatArab}
            </p>
            <p className="mx-auto mt-5 max-w-[62ch] font-serif text-[16px] leading-[1.75] text-[#F7F3EA]/90 sm:text-[17px]">
              &ldquo;{profil.gagasan.ayatTerjemah}&rdquo;{' '}
              <span className="text-[#E6C58B]">({profil.gagasan.ayatSumber})</span>
            </p>
          </div>

          {/* Lima nilai Al-Iman ditampilkan sebagai satu rangkaian berurutan */}
          <div className="mt-16 border-t border-[#2F4F3C] pt-12">
            <h3 className="font-serif text-[1.4rem] font-semibold text-[#F7F3EA]">
              {profil.gagasan.nilaiJudul}
            </h3>

            <ol className="mt-6 divide-y divide-[#2F4F3C] border-t border-b border-[#2F4F3C]">
              {profil.gagasan.nilai.map((nilai) => (
                <li
                  key={nilai.urutan}
                  className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="text-sm font-medium tabular-nums text-[#E6C58B] sm:col-span-1">
                    {nilai.urutan}
                  </span>
                  <h4 className="font-serif text-[1.35rem] font-semibold text-[#F7F3EA] sm:col-span-3">
                    {nilai.judul}
                  </h4>
                  <p className="text-[15.5px] leading-[1.65] text-[#F7F3EA]/85 sm:col-span-8">
                    {nilai.keterangan}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-10 text-center font-serif text-[1.15rem] italic tracking-[0.01em] text-[#E6C58B] sm:text-[1.3rem]">
              {profil.gagasan.penutup}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
