import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { useRef } from 'react';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  // Scroll-driven transforms for the centerpiece coffee cup
  const cupRotate = useTransform(smoothProgress, [0, 1], [0, 110]);
  const cupY = useTransform(smoothProgress, [0, 1], [0, 120]);
  const cupScale = useTransform(smoothProgress, [0, 0.7, 1], [1, 1.08, 0.96]);
  const ringRotate = useTransform(smoothProgress, [0, 1], [0, -65]);
  const noteY = useTransform(smoothProgress, [0, 1], [0, -45]);
  const textY = useTransform(smoothProgress, [0, 1], [0, 50]);
  const textOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.2]);

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToNext = () => {
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[96vh] items-center overflow-hidden bg-[#0B0705] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Subtle Atmospheric Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/hero-coffee.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0705] via-[#0B0705]/92 to-[#0B0705]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0705] via-transparent to-[#0B0705]/70" />
        {/* Warm caramel ambient glow behind the cup */}
        <div className="pointer-events-none absolute top-1/2 right-[8%] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#D49B63]/12 blur-[120px]" />
      </div>

      {/* Main Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Typography & Actions */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="lg:col-span-7"
        >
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
        </motion.div>

        {/* Right: Scroll-Animated Coffee Cup Showcase */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: cupY, scale: cupScale }}
            className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px]"
          >
            {/* Outer Orbital Ring (counter-rotates on scroll) */}
            <motion.div
              style={{ rotate: ringRotate }}
              className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#D49B63]/30"
            />
            <div className="pointer-events-none absolute inset-4 rounded-full border border-[#D49B63]/15" />

            {/* Rotating Coffee Cup Medallion */}
            <motion.div
              style={{ rotate: cupRotate }}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative h-[240px] w-[240px] overflow-hidden rounded-full border-2 border-[#D49B63]/40 bg-[#140E0A] shadow-[0_30px_80px_rgba(0,0,0,0.75)] sm:h-[310px] sm:w-[310px] lg:h-[345px] lg:w-[345px]"
            >
              <img
                src="./images/latte.jpg"
                alt="Фирменный латте в чашке brew."
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#F5ECE2]/10" />
            </motion.div>

            {/* Floating Tasting Note Pill */}
            <motion.div
              style={{ y: noteY }}
              className="absolute -bottom-2 left-2 rounded-2xl border border-[#D49B63]/30 bg-[#140E0A]/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:bottom-3 sm:-left-4"
            >
              <div className="text-[11px] font-medium text-[#D49B63]">Свежая обжарка</div>
              <div className="font-display text-lg font-medium text-[#F5ECE2]">
                Карамель и фундук
              </div>
            </motion.div>

            {/* Top-Right Origin Badge */}
            <motion.div
              style={{ y: noteY }}
              className="absolute top-3 right-0 rounded-full border border-[#D49B63]/25 bg-[#1C140F]/90 px-3.5 py-1.5 text-xs font-semibold text-[#E8B884] shadow-lg backdrop-blur-md sm:top-6"
            >
              100% Арабика
            </motion.div>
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
