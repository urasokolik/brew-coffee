import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Gift, Sparkles, X } from 'lucide-react';
import { useState } from 'react';

export function PromoBanner() {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const promoCode = 'BREW10';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <section id="promo" className="bg-[#0B0705] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-[340px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#D49B63]/25 bg-[#140E0A] shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
        >
          {/* Background Dessert Image */}
          <div className="absolute inset-0">
            <img
              src="./images/dessert-promo.jpg"
              alt="Авторский десерт и свежая выпечка в кофейне brew."
              className="h-full w-full object-cover object-center opacity-75"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0705] via-[#0B0705]/88 to-[#0B0705]/30" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-xl px-7 py-14 sm:px-14 sm:py-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D49B63]/30 bg-[#140E0A]/80 px-3.5 py-1.5 text-xs font-medium text-[#E8B884] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Приятное знакомство</span>
            </div>

            <h2 className="mt-5 font-display text-4xl leading-[1.06] font-medium text-[#F5ECE2] sm:text-5xl">
              Скидка 10% на первый заказ
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#A89788]">
              На любой напиток и свежий десерт с витрины. Заберите промокод сейчас и
              покажите его бариста при заказе или примените в корзине.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#D49B63] px-7 py-4 text-sm font-semibold text-[#0B0705] shadow-[0_10px_30px_rgba(212,155,99,0.25)] transition-all hover:bg-[#E8B884] active:scale-[0.98]"
              >
                <Gift className="h-4 w-4" />
                <span>Получить скидку</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Discount Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-[#D49B63]/25 bg-[#140E0A] p-7 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#D49B63]/20 text-[#A89788] transition-colors hover:border-[#D49B63] hover:text-[#F5ECE2]"
                aria-label="Закрыть"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="font-display text-3xl font-medium text-[#F5ECE2]">
                Ваш промокод на 10%
              </h3>
              <p className="mt-2 text-sm text-[#A89788]">
                Действует на весь первый заказ напитков и десертов в кофейне brew.
              </p>

              {/* Promo code copy box */}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-dashed border-[#D49B63]/50 bg-[#1C140F] px-5 py-4">
                <span className="font-mono text-xl font-bold tracking-widest text-[#E8B884]">
                  {promoCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D49B63] px-3.5 py-2 text-xs font-semibold text-[#0B0705] transition-colors hover:bg-[#E8B884]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Скопировано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Копировать</span>
                    </>
                  )}
                </button>
              </div>

              {/* Optional email send */}
              {sent ? (
                <div className="mt-6 rounded-2xl border border-[#D49B63]/25 bg-[#1C140F] p-4 text-sm text-[#F5ECE2]">
                  Отправили промокод <span className="font-semibold text-[#D49B63]">{promoCode}</span>{' '}
                  на <span className="underline">{email}</span>. Ждём вас в гости!
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                  <label className="block text-xs font-medium text-[#A89788]">
                    Или отправьте промокод себе на почту:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-4 py-2.5 text-sm text-[#F5ECE2] placeholder:text-[#A89788]/50 focus:border-[#D49B63] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-xl border border-[#D49B63]/35 bg-[#1C140F] px-4 py-2.5 text-sm font-semibold text-[#F5ECE2] transition-colors hover:bg-[#D49B63] hover:text-[#0B0705]"
                    >
                      Отправить
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
