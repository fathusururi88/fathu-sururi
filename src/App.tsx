import { CatatanSection } from './components/CatatanSection';
import { Footer } from './components/Footer';
import { GagasanSection } from './components/GagasanSection';
import { GaleriSection } from './components/GaleriSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { JadwalKajianSection } from './components/JadwalKajianSection';
import { KaryaSection } from './components/KaryaSection';
import { KontakSection } from './components/KontakSection';
import { LembagaSection } from './components/LembagaSection';
import { OrganisasiPenghargaanSection } from './components/OrganisasiPenghargaanSection';
import { TentangSection } from './components/TentangSection';
import { VideoSection } from './components/VideoSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#1C231F]">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#1A3A28] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#F7F3EA]"
      >
        Lewati ke konten utama
      </a>

      <Header />

      <main id="konten-utama">
        <HeroSection />
        <TentangSection />
        <OrganisasiPenghargaanSection />
        <LembagaSection />
        <GagasanSection />
        <KaryaSection />
        <CatatanSection />
        <GaleriSection />
        <JadwalKajianSection />
        <VideoSection />
        <KontakSection />
      </main>

      <Footer />
    </div>
  );
}
