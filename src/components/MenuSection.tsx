import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { type DrinkItem, FULL_MENU_EXTRA, SIGNATURE_DRINKS } from '../data/menu';

interface MenuSectionProps {
  onAddToCart: (item: DrinkItem) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'Всё меню' },
  { id: 'classic', label: 'Классика' },
  { id: 'cold', label: 'Холодные' },
  { id: 'signature', label: 'Авторские' },
  { id: 'pastry', label: 'Выпечка и десерты' },
] as const;

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]['id']>('all');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (item: DrinkItem) => {
    onAddToCart(item);
    setAddedId(item.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  const allItems = [...SIGNATURE_DRINKS, ...FULL_MENU_EXTRA];
  const filteredItems =
    activeCategory === 'all'
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-[#140E0A] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-[340px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-medium tracking-tight text-[#F5ECE2] sm:text-5xl">
              Избранное меню
            </h2>
            <p className="mt-3 text-base text-[#A89788]">
              Пять авторских и классических напитков, с которых начинается идеальное утро.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFullMenuOpen(true)}
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#D49B63]/35 bg-[#1C140F] px-5 py-3 text-sm font-semibold text-[#F5ECE2] transition-all hover:border-[#D49B63] hover:bg-[#D49B63] hover:text-[#0B0705]"
          >
            <span>Полное меню</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* 5 Signature Drink Cards (3 on top + 2 wider featured below on desktop, or responsive grid) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {SIGNATURE_DRINKS.map((drink, index) => {
            const isAdded = addedId === drink.id;
            // First 3 cards span 2 cols each (3x2 = 6), last 2 cards span 3 cols each (2x3 = 6) for balanced editorial layout
            const colSpanClass =
              index < 3 ? 'lg:col-span-2' : 'lg:col-span-3 sm:col-span-1';

            return (
              <motion.article
                key={drink.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`group flex flex-col overflow-hidden rounded-3xl border border-[#D49B63]/14 bg-[#1C140F] transition-all duration-300 hover:-translate-y-1 hover:border-[#D49B63]/45 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${colSpanClass}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0705]">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C140F] via-transparent to-transparent opacity-80" />

                  {drink.badge && (
                    <span className="absolute top-4 left-4 rounded-full border border-[#D49B63]/30 bg-[#0B0705]/80 px-3 py-1 text-xs font-medium text-[#E8B884] backdrop-blur-md">
                      {drink.badge}
                    </span>
                  )}

                  <span className="absolute right-4 bottom-4 rounded-full bg-[#0B0705]/80 px-3 py-1 text-xs text-[#A89788] backdrop-blur-md">
                    {drink.volume}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-medium text-[#F5ECE2] sm:text-3xl">
                        {drink.name}
                      </h3>
                      <span className="shrink-0 font-sans text-lg font-semibold text-[#D49B63] tabular-nums">
                        {drink.price} ₽
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#D49B63]/80">
                      {drink.origin}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A89788]">
                      {drink.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleAdd(drink)}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                        isAdded
                          ? 'bg-[#D49B63] text-[#0B0705]'
                          : 'border border-[#D49B63]/25 bg-[#140E0A] text-[#F5ECE2] hover:border-[#D49B63] hover:bg-[#D49B63] hover:text-[#0B0705]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Добавлено в заказ</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>Заказать</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full Menu Modal */}
      <AnimatePresence>
        {fullMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setFullMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#D49B63]/25 bg-[#140E0A] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-[#D49B63]/15 px-6 py-5 sm:px-8">
                <div>
                  <h3 className="font-display text-3xl font-medium text-[#F5ECE2]">
                    Полная карта <span className="text-[#D49B63]">brew.</span>
                  </h3>
                  <p className="mt-1 text-xs text-[#A89788]">
                    Кофе, авторские напитки и свежая выпечка
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFullMenuOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D49B63]/20 text-[#A89788] transition-colors hover:border-[#D49B63] hover:text-[#F5ECE2]"
                  aria-label="Закрыть полное меню"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Category Tabs */}
              <div className="flex gap-2 overflow-x-auto border-b border-[#D49B63]/10 px-6 py-3.5 sm:px-8">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      activeCategory === cat.id
                        ? 'bg-[#D49B63] text-[#0B0705]'
                        : 'border border-[#D49B63]/20 bg-[#1C140F] text-[#A89788] hover:text-[#F5ECE2]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Items List */}
              <div className="grid grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2 sm:p-8">
                {filteredItems.map((item) => {
                  const isAdded = addedId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-[#D49B63]/14 bg-[#1C140F] p-4 transition-colors hover:border-[#D49B63]/35"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="truncate font-display text-xl font-medium text-[#F5ECE2]">
                            {item.name}
                          </h4>
                          <span className="shrink-0 text-sm font-semibold text-[#D49B63] tabular-nums">
                            {item.price} ₽
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#A89788]">{item.volume}</p>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A89788]">
                          {item.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isAdded
                            ? 'bg-[#D49B63] text-[#0B0705]'
                            : 'border border-[#D49B63]/25 bg-[#140E0A] text-[#D49B63] hover:bg-[#D49B63] hover:text-[#0B0705]'
                        }`}
                        aria-label={`Добавить ${item.name} в заказ`}
                      >
                        {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
