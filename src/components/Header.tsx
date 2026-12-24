import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ambilDaftarMenu, profil } from '../data/profil';

export function Header() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [tergulir, setTergulir] = useState(false);
  const daftarMenu = ambilDaftarMenu();

  useEffect(() => {
    const handleScroll = () => setTergulir(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuTerbuka) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuTerbuka(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuTerbuka]);

  const tutupMenu = () => setMenuTerbuka(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        tergulir
          ? 'bg-[#F7F3EA]/98 border-b border-[#D6CFC1]'
          : 'bg-[#F7F3EA] border-b border-[#D6CFC1]/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:gap-6 lg:px-10">
        {/* Zona 1: Nama / wordmark satu baris */}
        <a
          href="#beranda"
          className="font-serif text-[17px] font-semibold tracking-tight text-[#1A3A28] whitespace-nowrap shrink-0 hover:text-[#2D5A3D] transition-colors"
        >
          {profil.identitas.namaPendek}
        </a>

        {/* Zona 2: Navigasi utama (desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {daftarMenu.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative py-1 text-sm font-medium text-[#1C231F]/80 hover:text-[#1A3A28] whitespace-nowrap shrink-0 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#BA7517] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Tombol aksi utama + tombol menu ponsel/tablet */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#1A3A28] px-5 py-2 text-sm font-medium text-[#F7F3EA] whitespace-nowrap shrink-0 hover:bg-[#2D5A3D] transition-colors"
          >
            Hubungi
          </a>

          <button
            type="button"
            aria-label={menuTerbuka ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuTerbuka}
            aria-controls="menu-ponsel"
            onClick={() => setMenuTerbuka((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D6CFC1] text-[#1A3A28] hover:bg-[#EFEADF] lg:hidden transition-colors"
          >
            {menuTerbuka ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu tarik ponsel/tablet yang aksesibel keyboard */}
      {menuTerbuka && (
        <nav
          id="menu-ponsel"
          aria-label="Navigasi ponsel"
          className="border-t border-[#D6CFC1] bg-[#F7F3EA] lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {daftarMenu.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={tutupMenu}
                className="flex min-h-[44px] items-center border-b border-[#D6CFC1]/60 text-[15px] font-medium text-[#1C231F] hover:text-[#1A3A28] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={tutupMenu}
              className="mt-3 mb-2 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#1A3A28] px-5 py-2.5 text-sm font-medium text-[#F7F3EA] hover:bg-[#2D5A3D] transition-colors sm:hidden"
            >
              Hubungi
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
