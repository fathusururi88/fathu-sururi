import { profil } from '../data/profil';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function GaleriSection() {
  const [utama, kedua, ketiga] = profil.galeri.foto;

  return (
    <section
      id="galeri"
      className="border-b border-[#D6CFC1] bg-[#F7F3EA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-[13px] font-medium text-[#8A5510]">Galeri</p>
          <h2 className="mt-2 font-serif text-[1.9rem] font-semibold leading-[1.2] text-[#1A3A28] sm:text-[2.35rem]">
            {profil.galeri.judul}
          </h2>

          {/* Susunan galeri tidak simetris: satu foto besar + dua foto bertumpuk */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
            {utama && (
              <figure className="flex flex-col lg:col-span-7">
                <div className="flex-1 overflow-hidden rounded-sm border border-[#D6CFC1]">
                  <SafeImage
                    asset={utama}
                    className="h-full aspect-[4/3] w-full object-cover lg:aspect-auto lg:min-h-[420px]"
                    containerClassName="h-full aspect-[4/3] w-full lg:aspect-auto lg:min-h-[420px]"
                  />
                </div>
                <figcaption className="mt-2.5 font-serif text-[14px] italic text-[#4A544E]">
                  {utama.caption}
                </figcaption>
              </figure>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-7">
              {kedua && (
                <figure>
                  <div className="overflow-hidden rounded-sm border border-[#D6CFC1]">
                    <SafeImage
                      asset={kedua}
                      className="aspect-[16/10] w-full object-cover"
                      containerClassName="aspect-[16/10] w-full"
                    />
                  </div>
                  <figcaption className="mt-2.5 font-serif text-[14px] italic text-[#4A544E]">
                    {kedua.caption}
                  </figcaption>
                </figure>
              )}

              {ketiga && (
                <figure>
                  <div className="overflow-hidden rounded-sm border border-[#D6CFC1]">
                    <SafeImage
                      asset={ketiga}
                      className="aspect-[16/10] w-full object-cover"
                      containerClassName="aspect-[16/10] w-full"
                    />
                  </div>
                  <figcaption className="mt-2.5 font-serif text-[14px] italic text-[#4A544E]">
                    {ketiga.caption}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
