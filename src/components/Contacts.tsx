import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { useState } from 'react';

export function Contacts() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [mapZoomed, setMapZoomed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contacts" className="border-t border-[#D49B63]/12 bg-[#140E0A] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-[340px]">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-medium tracking-tight text-[#F5ECE2] sm:text-5xl">
            Ждём вас на чашку кофе
          </h2>
          <p className="mt-3 text-base text-[#A89788]">
            Заглядывайте в гости, бронируйте столик заранее или напишите нам по любому вопросу.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Info + Interactive Visual Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#D49B63]/14 bg-[#1C140F] p-5">
                <MapPin className="h-5 w-5 text-[#D49B63]" strokeWidth={1.75} />
                <div className="mt-3 text-xs font-medium text-[#A89788]">Адрес</div>
                <div className="mt-1 text-sm font-medium text-[#F5ECE2]">
                  ул. Покровка, 28с2
                  <span className="block text-xs text-[#A89788]">Москва, м. Чистые пруды</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D49B63]/14 bg-[#1C140F] p-5">
                <Clock className="h-5 w-5 text-[#D49B63]" strokeWidth={1.75} />
                <div className="mt-3 text-xs font-medium text-[#A89788]">График работы</div>
                <div className="mt-1 text-sm font-medium text-[#F5ECE2]">
                  Пн–Пт: 08:00 – 22:00
                  <span className="block text-xs text-[#A89788]">Сб–Вс: 09:00 – 23:00</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D49B63]/14 bg-[#1C140F] p-5">
                <Phone className="h-5 w-5 text-[#D49B63]" strokeWidth={1.75} />
                <div className="mt-3 text-xs font-medium text-[#A89788]">Телефон</div>
                <a
                  href="tel:+74951234567"
                  className="mt-1 block text-sm font-medium text-[#F5ECE2] transition-colors hover:text-[#D49B63]"
                >
                  +7 (495) 123-45-67
                </a>
                <div className="mt-2 flex items-center gap-3">
                  <a
                    href="https://t.me"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#D49B63] hover:text-[#E8B884]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#D49B63] hover:text-[#E8B884]"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Stylized Dark-Chocolate City Map */}
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-[#D49B63]/20 bg-[#0B0705] min-h-[290px]">
              {/* Stylized Street Grid SVG */}
              <svg
                viewBox="0 0 800 400"
                className={`h-full w-full object-cover transition-transform duration-500 ${
                  mapZoomed ? 'scale-125' : 'scale-100'
                }`}
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#D49B63" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#D49B63" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="800" height="400" fill="#0D0806" />
                {/* Subtle city blocks */}
                <g stroke="#241912" strokeWidth="2" fill="none">
                  <path d="M0 90 L800 130" />
                  <path d="M0 210 L800 185" />
                  <path d="M0 320 L800 295" />
                  <path d="M140 0 L190 400" />
                  <path d="M380 0 L350 400" />
                  <path d="M580 0 L620 400" />
                  <path d="M220 105 L595 198" stroke="#332319" strokeWidth="5" />
                  <path d="M365 0 L395 400" stroke="#2D1F16" strokeWidth="4" />
                </g>
                {/* Street labels */}
                <g fill="#6E5D50" fontSize="12" fontFamily="Manrope, sans-serif">
                  <text x="235" y="138" transform="rotate(14 235 138)">
                    ул. Покровка
                  </text>
                  <text x="415" y="75">Чистопрудный бульвар</text>
                  <text x="580" y="255">Лялин переулок</text>
                </g>
                {/* Glow */}
                <circle cx="400" cy="185" r="75" fill="url(#pinGlow)" />
              </svg>

              {/* Interactive Pin Overlay */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="relative -mt-4 flex flex-col items-center">
                  <span className="rounded-xl border border-[#D49B63]/40 bg-[#140E0A]/95 px-3.5 py-1.5 font-display text-lg font-semibold text-[#F5ECE2] shadow-xl backdrop-blur-md">
                    brew<span className="text-[#D49B63]">.</span>
                  </span>
                  <div className="mt-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#D49B63] shadow-[0_0_20px_rgba(212,155,99,0.8)]">
                    <div className="h-2 w-2 rounded-full bg-[#0B0705]" />
                  </div>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-[#D49B63]/20 bg-[#140E0A]/90 px-3.5 py-1.5 text-xs text-[#A89788] backdrop-blur-md">
                  5 мин пешком от м. Чистые пруды
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMapZoomed((z) => !z)}
                    className="rounded-xl border border-[#D49B63]/30 bg-[#140E0A]/90 px-3.5 py-2 text-xs font-medium text-[#F5ECE2] backdrop-blur-md transition-colors hover:border-[#D49B63]"
                  >
                    {mapZoomed ? 'Отдалить' : 'Приблизить'}
                  </button>
                  <a
                    href="https://yandex.ru/maps/?text=Москва%2C%20Покровка%2028"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#D49B63] px-3.5 py-2 text-xs font-semibold text-[#0B0705] transition-colors hover:bg-[#E8B884]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Маршрут</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Feedback Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-[#D49B63]/20 bg-[#1C140F] p-7 sm:p-9 lg:col-span-5"
          >
            <h3 className="font-display text-3xl font-medium text-[#F5ECE2]">
              Напишите нам
            </h3>
            <p className="mt-2 text-sm text-[#A89788]">
              Сотрудничество, кейтеринг на мероприятие или отзыв о нашем кофе.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#D49B63]/30 bg-[#140E0A] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#D49B63]" />
                <h4 className="mt-4 font-display text-2xl font-medium text-[#F5ECE2]">
                  Сообщение отправлено
                </h4>
                <p className="mt-2 text-sm text-[#A89788]">
                  Спасибо, {name}! Наш управляющий свяжется с вами в ближайшее время.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setContact('');
                    setMessage('');
                  }}
                  className="mt-6 rounded-xl border border-[#D49B63]/35 px-5 py-2.5 text-xs font-semibold text-[#F5ECE2] transition-colors hover:bg-[#D49B63] hover:text-[#0B0705]"
                >
                  Отправить ещё одно
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="fb-name" className="block text-xs font-medium text-[#A89788]">
                    Ваше имя
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Александр"
                    className="mt-1.5 w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-4 py-3 text-sm text-[#F5ECE2] placeholder:text-[#A89788]/45 focus:border-[#D49B63] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="fb-contact" className="block text-xs font-medium text-[#A89788]">
                    Телефон или Telegram
                  </label>
                  <input
                    id="fb-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+7 (999) 000-00-00"
                    className="mt-1.5 w-full rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-4 py-3 text-sm text-[#F5ECE2] placeholder:text-[#A89788]/45 focus:border-[#D49B63] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="fb-msg" className="block text-xs font-medium text-[#A89788]">
                    Сообщение
                  </label>
                  <textarea
                    id="fb-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Расскажите, чем мы можем помочь..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#D49B63]/20 bg-[#0B0705] px-4 py-3 text-sm text-[#F5ECE2] placeholder:text-[#A89788]/45 focus:border-[#D49B63] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-[#D49B63] px-6 py-3.5 text-sm font-semibold text-[#0B0705] transition-all hover:bg-[#E8B884] active:scale-[0.99]"
                >
                  Отправить сообщение
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
