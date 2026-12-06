import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Users, X } from 'lucide-react';
import { useState } from 'react';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-08');
  const [time, setTime] = useState('18:30');
  const [guests, setGuests] = useState('2');
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setConfirmed(true);
  };

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={handleClose}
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
              onClick={handleClose}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#D49B63]/20 text-[#A89788] transition-colors hover:border-[#D49B63] hover:text-[#F5ECE2]"
              aria-label="Закрыть"
            >
              <X className="h-4 w-4" />
            </button>

            {confirmed ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#D49B63]" />
                <h3 className="mt-4 font-display text-3xl font-medium text-[#F5ECE2]">
                  Столик забронирован
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A89788]">
                  Ждём вас, <span className="text-[#F5ECE2]">{name}</span>, {date} в {time} (гостей:{' '}
                  {guests}). Напомним о визите по номеру {phone}.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 w-full rounded-xl bg-[#D49B63] py-3 text-sm font-semibold text-[#0B0705] transition-colors hover:bg-[#E8B884]"
                >
                  Отлично
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-3xl font-medium text-[#F5ECE2]">
                  Забронировать столик
                </h3>
                <p className="mt-1.5 text-sm text-[#A89788]">
                  Подберём самое уютное место у окна или рядом с барной стойкой.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-[#A89788]">
                        <Calendar className="h-3.5 w-3.5 text-[#D49B63]" />
                        <span>Дата</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-3 py-2.5 text-xs text-[#F5ECE2] focus:border-[#D49B63] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-[#A89788]">
                        <Clock className="h-3.5 w-3.5 text-[#D49B63]" />
                        <span>Время</span>
                      </label>
                      <input
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-3 py-2.5 text-xs text-[#F5ECE2] focus:border-[#D49B63] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-1.5 text-xs text-[#A89788]">
                        <Users className="h-3.5 w-3.5 text-[#D49B63]" />
                        <span>Гости</span>
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-3 py-2.5 text-xs text-[#F5ECE2] focus:border-[#D49B63] focus:outline-none"
                      >
                        <option value="1">1 гость</option>
                        <option value="2">2 гостя</option>
                        <option value="3">3 гостя</option>
                        <option value="4">4 гостя</option>
                        <option value="5+">5+ гостей</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#A89788]">Имя</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Мария"
                      className="mt-1.5 w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-4 py-3 text-sm text-[#F5ECE2] placeholder:text-[#A89788]/45 focus:border-[#D49B63] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#A89788]">Телефон</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (999) 000-00-00"
                      className="mt-1.5 w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-4 py-3 text-sm text-[#F5ECE2] placeholder:text-[#A89788]/45 focus:border-[#D49B63] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-xl bg-[#D49B63] py-3.5 text-sm font-semibold text-[#0B0705] transition-colors hover:bg-[#E8B884]"
                  >
                    Подтвердить бронь
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
