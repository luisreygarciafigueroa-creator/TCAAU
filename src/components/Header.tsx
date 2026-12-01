import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onVerifyCore: () => void;
}

const NAV_LINKS = [
  { href: '#canon', label: 'Canon' },
  { href: '#teseracto', label: 'Dos líneas' },
  { href: '#superposicion', label: 'Superposición' },
  { href: '#nucleo', label: 'Núcleo' },
  { href: '#investigacion', label: 'Investigación' },
];

export function Header({ onVerifyCore }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200/80">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          className="font-serif text-xl font-semibold tracking-tight text-[#163832] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163832]"
        >
          IOM Studio
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 hover:text-[#163832] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163832]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onVerifyCore}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163832]"
          >
            Verificar núcleo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-stone-200 text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 bg-[#FBF9F5] px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-stone-700 hover:text-[#163832]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onVerifyCore();
            }}
            className="w-full mt-2 px-4 py-2.5 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors cursor-pointer"
          >
            Verificar núcleo
          </button>
        </div>
      )}
    </header>
  );
}
