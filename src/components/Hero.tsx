import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0B0705] pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Background Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/hero-coffee.jpg"
          alt="Чашка свежесваренного кофе в кофейне brew."
          className="h-full w-full object-cover object-center opacity-75"
        />
        {/* Editorial dark-chocolate directional vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0705] via-[#0B0705]/80 to-[#0B0705]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0705] via-transparent to-[#0B0705]/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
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
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#D49B63] px-7 py-4 text-sm font-semibold text-[#0B0705] shadow-[0_10px_30px_rgba(212,155,99,0.2)] transition-all hover:bg-[#E8B884] active:scale-[0.98]"
            >
              <span>Перейти в меню</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center rounded-xl border border-[#D49B63]/30 bg-[#140E0A]/70 px-6 py-4 text-sm font-medium text-[#F5ECE2] backdrop-blur-md transition-colors hover:border-[#D49B63]/70 hover:bg-[#1C140F]"
            >
              Забронировать столик
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
