import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useState } from 'react';

export function About() {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section id="about" className="bg-[#0B0705] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-[340px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interior Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#D49B63]/20 bg-[#140E0A] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <img
                src="./images/interior-cafe.jpg"
                alt="Интерьер кофейни brew."
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0705]/40 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight text-[#F5ECE2] sm:text-5xl">
              Небольшая кофейня с большой любовью к кофе.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#A89788] sm:text-lg">
              Мы создали <span className="text-[#F5ECE2]">brew.</span> как тихую гавань посреди
              городского ритма. Здесь нет спешки — только выверенный помол, чистая вода,
              свежая обжарка и тёплое пространство, куда хочется возвращаться каждое утро.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#A89788]">
              Каждую неделю наши бариста тестируют новые лоты, настраивают рецепты под погоду
              и влажность, чтобы ваш эспрессо или капучино всегда звучал безупречно.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className="group inline-flex items-center gap-2 rounded-xl border border-[#D49B63]/40 bg-[#140E0A] px-6 py-3.5 text-sm font-semibold text-[#F5ECE2] transition-all hover:border-[#D49B63] hover:bg-[#D49B63] hover:text-[#0B0705]"
              >
                <span>Узнать больше</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="flex items-center gap-6 border-l border-[#D49B63]/20 pl-6">
                <div>
                  <div className="font-display text-2xl font-semibold text-[#D49B63]">88+</div>
                  <div className="text-xs text-[#A89788]">оценка зерна SCA</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-[#D49B63]">100%</div>
                  <div className="text-xs text-[#A89788]">свежая обжарка</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Story Modal */}
      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setStoryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border border-[#D49B63]/25 bg-[#140E0A] p-7 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setStoryOpen(false)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#D49B63]/20 text-[#A89788] transition-colors hover:border-[#D49B63] hover:text-[#F5ECE2]"
                aria-label="Закрыть"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="font-display text-3xl font-medium text-[#F5ECE2]">
                Философия <span className="text-[#D49B63]">brew.</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#A89788] sm:text-base">
                Вкус чашки начинается задолго до эспрессо-машины. Мы работаем напрямую с
                локальными обжарщиками, которые отбирают сезонные урожаи и бережно раскрывают
                природную сладость зерна без лишней горечи.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  'Собственная система минерализации воды для чистоты вкуса',
                  'Альтернативное молоко без доплат за заботу о каждом госте',
                  'Выпечка из печи каждые два часа в течение дня',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#F5ECE2]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D49B63]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  className="rounded-xl bg-[#D49B63] px-6 py-2.5 text-sm font-semibold text-[#0B0705] transition-colors hover:bg-[#E8B884]"
                >
                  Понятно
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
