import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenCart: () => void;
  cartCount: number;
}

const NAV_LINKS = [
  { label: 'Меню', href: '#menu' },
  { label: 'О нас', href: '#about' },
  { label: 'Акции', href: '#promo' },
  { label: 'Контакты', href: '#contacts' },
];

export function Header({ onOpenBooking, onOpenCart, cartCount }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#D49B63]/15 bg-[#0B0705]/85 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#0B0705]/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D49B63]/30 bg-[#140E0A] text-[#D49B63] transition-colors group-hover:border-[#D49B63] group-hover:bg-[#D49B63]/15">
              <Coffee className="h-4.5 w-4.5" strokeWidth={1.75} />
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight text-[#F5ECE2]">
              brew<span className="text-[#D49B63]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Основная навигация">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-sm font-medium text-[#A89788] transition-colors hover:text-[#F5ECE2]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            {cartCount > 0 && (
              <button
                type="button"
                onClick={onOpenCart}
                className="relative flex items-center gap-2 rounded-xl border border-[#D49B63]/25 bg-[#1C140F] px-3.5 py-2.5 text-sm font-medium text-[#F5ECE2] transition-colors hover:border-[#D49B63]/60"
                aria-label="Открыть заказ"
              >
                <ShoppingBag className="h-4 w-4 text-[#D49B63]" />
                <span>{cartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenBooking}
              className="rounded-xl bg-[#D49B63] px-5 py-2.5 text-sm font-semibold text-[#0B0705] transition-all hover:bg-[#E8B884] active:scale-[0.98]"
            >
              Забронировать столик
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 md:hidden">
            {cartCount > 0 && (
              <button
                type="button"
                onClick={onOpenCart}
                className="flex items-center gap-1.5 rounded-xl border border-[#D49B63]/25 bg-[#1C140F] px-3 py-2 text-xs font-medium text-[#F5ECE2]"
                aria-label="Открыть заказ"
              >
                <ShoppingBag className="h-4 w-4 text-[#D49B63]" />
                <span>{cartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D49B63]/25 bg-[#140E0A] text-[#F5ECE2] transition-colors hover:border-[#D49B63]/60"
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[68px] z-30 border-b border-[#D49B63]/15 bg-[#140E0A]/98 px-5 py-6 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Мобильная навигация">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="rounded-xl px-3 py-3 text-base font-medium text-[#F5ECE2] transition-colors hover:bg-[#1C140F]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 border-t border-[#D49B63]/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full rounded-xl bg-[#D49B63] px-5 py-3.5 text-sm font-semibold text-[#0B0705] transition-colors hover:bg-[#E8B884]"
              >
                Забронировать столик
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
