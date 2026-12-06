import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import type { DrinkItem } from '../data/menu';

export interface CartEntry {
  item: DrinkItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  onClose,
  entries,
  onUpdateQty,
  onClear,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const subtotal = entries.reduce((sum, e) => sum + e.item.price * e.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'BREW10') {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    setOrdered(true);
    onClear();
  };

  const handleClose = () => {
    setOrdered(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#D49B63]/20 bg-[#140E0A] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D49B63]/15 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#D49B63]" />
                <h3 className="font-display text-2xl font-medium text-[#F5ECE2]">Ваш заказ</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D49B63]/20 text-[#A89788] transition-colors hover:border-[#D49B63] hover:text-[#F5ECE2]"
                aria-label="Закрыть корзину"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {ordered ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#D49B63]" />
                <h4 className="mt-4 font-display text-3xl font-medium text-[#F5ECE2]">
                  Заказ принят
                </h4>
                <p className="mt-2 text-sm text-[#A89788]">
                  Бариста уже готовит ваши напитки. Заберите заказ у стойки через 7–10 минут.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 rounded-xl bg-[#D49B63] px-7 py-3 text-sm font-semibold text-[#0B0705] hover:bg-[#E8B884]"
                >
                  Вернуться на сайт
                </button>
              </div>
            ) : entries.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <p className="font-display text-2xl text-[#F5ECE2]">Пока пусто</p>
                <p className="mt-2 text-sm text-[#A89788]">
                  Выберите любимый напиток или десерт в меню.
                </p>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto p-6">
                  {entries.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-[#D49B63]/14 bg-[#1C140F] p-3.5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate font-display text-xl font-medium text-[#F5ECE2]">
                          {item.name}
                        </h4>
                        <div className="text-xs font-semibold text-[#D49B63] tabular-nums">
                          {item.price * quantity} ₽
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-[#D49B63]/20 bg-[#140E0A] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="p-1 text-[#A89788] hover:text-[#F5ECE2]"
                          aria-label="Уменьшить количество"
                        >
                          {quantity === 1 ? (
                            <Trash2 className="h-3.5 w-3.5" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="min-w-[16px] text-center text-xs font-semibold text-[#F5ECE2] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="p-1 text-[#A89788] hover:text-[#F5ECE2]"
                          aria-label="Увеличить количество"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary & Promo */}
                <div className="border-t border-[#D49B63]/15 bg-[#0B0705] p-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Промокод (BREW10)"
                      className="w-full rounded-xl border border-[#D49B63]/20 bg-[#140E0A] px-3.5 py-2.5 text-xs text-[#F5ECE2] placeholder:text-[#A89788]/50 focus:border-[#D49B63] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="shrink-0 rounded-xl border border-[#D49B63]/35 px-4 py-2.5 text-xs font-semibold text-[#F5ECE2] hover:bg-[#D49B63] hover:text-[#0B0705]"
                    >
                      Применить
                    </button>
                  </div>

                  {promoApplied && (
                    <div className="mt-2 text-xs text-[#D49B63]">
                      Промокод BREW10 применён (−10%)
                    </div>
                  )}

                  <div className="mt-4 space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#A89788]">
                      <span>Сумма</span>
                      <span className="tabular-nums">{subtotal} ₽</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-[#D49B63]">
                        <span>Скидка 10%</span>
                        <span className="tabular-nums">−{discount} ₽</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 text-base font-semibold text-[#F5ECE2]">
                      <span>Итого</span>
                      <span className="text-[#D49B63] tabular-nums">{total} ₽</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="mt-5 w-full rounded-xl bg-[#D49B63] py-3.5 text-sm font-semibold text-[#0B0705] transition-colors hover:bg-[#E8B884]"
                  >
                    Оформить самовывоз
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
