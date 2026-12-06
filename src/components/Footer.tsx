import { Camera, Coffee, Send } from 'lucide-react';

export function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#D49B63]/15 bg-[#0B0705] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-[340px]">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Logo & Tagline */}
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D49B63]/30 bg-[#140E0A] text-[#D49B63]">
                <Coffee className="h-4.5 w-4.5" strokeWidth={1.75} />
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-[#F5ECE2]">
                brew<span className="text-[#D49B63]">.</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#A89788]">
              Спешелти кофейня в центре Москвы. Атмосфера уюта и вкус, который остаётся с вами
              надолго.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-6 text-sm text-[#A89788]" aria-label="Навигация в подвале">
            {[
              { label: 'Меню', href: '#menu' },
              { label: 'О нас', href: '#about' },
              { label: 'Акции', href: '#promo' },
              { label: 'Контакты', href: '#contacts' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
                className="transition-colors hover:text-[#F5ECE2]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Contacts & Socials */}
          <div className="flex flex-col gap-2 text-sm text-[#A89788] md:items-end">
            <a
              href="tel:+74951234567"
              className="font-medium text-[#F5ECE2] transition-colors hover:text-[#D49B63]"
            >
              +7 (495) 123-45-67
            </a>
            <span className="text-xs">ул. Покровка, 28с2 • Ежедневно с 08:00</span>
            <div className="mt-1 flex items-center gap-3">
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D49B63]/20 bg-[#140E0A] text-[#D49B63] transition-colors hover:border-[#D49B63]"
              >
                <Send className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D49B63]/20 bg-[#140E0A] text-[#D49B63] transition-colors hover:border-[#D49B63]"
              >
                <Camera className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#D49B63]/10 pt-6 text-xs text-[#A89788]/70 sm:flex-row">
          <span>© {new Date().getFullYear()} brew. Все права защищены.</span>
          <span>Сделано с любовью к спешелти кофе</span>
        </div>
      </div>
    </footer>
  );
}
