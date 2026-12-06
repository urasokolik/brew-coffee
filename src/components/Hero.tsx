import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToNext = () => {
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[96vh] items-center overflow-hidden bg-[#0B0705] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/hero-coffee.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-left opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0705] via-[#0B0705]/92 to-[#0B0705]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0705] via-transparent to-[#0B0705]/70" />
        <div className="pointer-events-none absolute top-1/2 right-[12%] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#D49B63]/16 blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl pb-56 lg:pb-0">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl leading-[1.02] font-medium tracking-tight text-[#F5ECE2] sm:text-6xl lg:text-7xl"
          >
            Кофе, который вдохновляет
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[#A89788] sm:text-lg"
          >
            Атмосфера уюта, вкус, который остаётся с вами надолго.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={scrollToMenu}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#D49B63] px-7 py-4 text-sm font-semibold text-[#0B0705] shadow-[0_10px_30px_rgba(212,155,99,0.25)] transition-all hover:bg-[#E8B884] active:scale-[0.98]"
            >
              <span>Перейти в меню</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center rounded-xl border border-[#D49B63]/30 bg-[#140E0A]/80 px-6 py-4 text-sm font-medium text-[#F5ECE2] backdrop-blur-md transition-colors hover:border-[#D49B63]/70 hover:bg-[#1C140F]"
            >
              Забронировать столик
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Прокрутить вниз"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium text-[#A89788] transition-colors hover:text-[#D49B63] sm:inline-flex"
      >
        <span>Листайте вниз</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#D49B63]" />
        </motion.span>
      </button>
    </section>
  );
}
