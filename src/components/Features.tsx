import { motion } from 'framer-motion';
import { Coffee, Croissant, Flame, HeartHandshake } from 'lucide-react';

const FEATURES = [
  {
    icon: Coffee,
    title: 'Отборный кофе',
    description: 'Зерно класса спешелти от проверенных микролотов Эфиопии, Колумбии и Бразилии.',
  },
  {
    icon: Croissant,
    title: 'Свежая выпечка',
    description: 'Выпекаем каждое утро на натуральном сливочном масле: от слоёных круассанов до тартов.',
  },
  {
    icon: Flame,
    title: 'Уютная атмосфера',
    description: 'Тёплый приглушённый свет, натуральное дерево и музыка, в которой хочется задержаться.',
  },
  {
    icon: HeartHandshake,
    title: 'Забота о гостях',
    description: 'Поможем подобрать напиток под настроение, приготовим на любом альтернативном молоке.',
  },
];

export function Features() {
  return (
    <section id="features" className="border-y border-[#D49B63]/12 bg-[#140E0A] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-2xl border border-[#D49B63]/12 bg-[#1C140F]/70 p-6 transition-colors hover:border-[#D49B63]/35"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D49B63]/25 bg-[#140E0A] text-[#D49B63] transition-colors group-hover:bg-[#D49B63]/15">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-2xl font-medium text-[#F5ECE2]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A89788]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
