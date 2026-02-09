"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    number: "01",
    title: "1000+ Words",
    description:
      "A rich vocabulary organized into intuitive categories with articles, plurals, and example sentences.",
    iconPath: "/images/icon_1.svg",
  },
  {
    number: "02",
    title: "Audio Pronunciation",
    description:
      "Hear every word spoken correctly with built-in text-to-speech. Train your ear and perfect your accent.",
    iconPath: "/images/icon_2.svg",
  },
  {
    number: "03",
    title: "Smart Categories",
    description:
      "Navigate intuitive categories and subcategories to find exactly the words you need.",
    iconPath: "/images/icon_3.svg",
  },
  {
    number: "04",
    title: "Quick Search",
    description:
      "Find any word instantly across all categories with smart, responsive search.",
    iconPath: "/images/icon_4.svg",
  },
  {
    number: "05",
    title: "Favorites",
    description:
      "Save the subcategories you use most and build your personalized study list.",
    iconPath: "/images/icon_5.svg",
  },
  {
    number: "06",
    title: "Dark Mode",
    description:
      "Comfortable studying in any lighting condition — day or night.",
    iconPath: "/images/icon_6.svg",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <span className="text-sm font-semibold text-sage-600 uppercase tracking-wider">
            Features
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 tracking-tight">
            Everything you need{" "}
            <span className="text-gradient">in one place</span>
          </h2>
          <p className="mt-3 text-base text-navy-400">
            Article, plural form, and audio pronunciation on every card.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Card 1: 1000+ Words — soft indigo */}
          <BentoCard
            feature={features[0]}
            index={0}
            className="sm:col-span-2 bg-feature-indigo"
            layout="horizontal"
          />

          {/* Card 2: Audio Pronunciation — rosewood */}
          <BentoCard
            feature={features[1]}
            index={1}
            className="sm:row-span-2 bg-feature-rose"
            layout="tall"
          />

          {/* Card 3: Smart Categories — eucalyptus */}
          <BentoCard
            feature={features[2]}
            index={2}
            className="bg-feature-eucalyptus"
            layout="compact"
          />

          {/* Card 4: Quick Search — honey */}
          <BentoCard
            feature={features[3]}
            index={3}
            className="bg-feature-honey"
            layout="compact"
          />

          {/* Card 5: Favorites — terra */}
          <BentoCard
            feature={features[4]}
            index={4}
            className="bg-feature-terra"
            layout="compact"
          />

          {/* Card 6: Dark Mode — graphite */}
          <BentoCard
            feature={features[5]}
            index={5}
            className="sm:col-span-2 bg-feature-graphite"
            layout="horizontal"
          />
        </div>
      </div>
    </section>
  );
}

interface BentoCardProps {
  feature: (typeof features)[number];
  index: number;
  className: string;
  layout: "horizontal" | "tall" | "compact";
}

function BentoCard({ feature, index, className, layout }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`${className} rounded-2xl relative overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
    >
      {/* Decorative background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/[0.04]" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-white/[0.03]" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-black/[0.08]" />
      </div>

      {/* Content */}
      {layout === "horizontal" && <HorizontalLayout feature={feature} />}
      {layout === "tall" && <TallLayout feature={feature} />}
      {layout === "compact" && <CompactLayout feature={feature} />}
    </motion.div>
  );
}

function HorizontalLayout({
  feature,
}: {
  feature: (typeof features)[number];
}) {
  return (
    <div className="relative z-10 h-full flex items-end justify-between p-6 sm:p-8 min-h-[220px]">
      <div className="flex-1">
        <span className="inline-block text-sm font-semibold text-white/55 tracking-[0.15em] mb-3">
          {feature.number}
        </span>
        <h3 className="text-2xl font-bold text-white mb-2">
          {feature.title}
        </h3>
        <p className="text-sm text-white/80 leading-relaxed max-w-[280px]">
          {feature.description}
        </p>
      </div>
      <div className="w-24 h-24 sm:w-28 sm:h-28 relative flex-shrink-0 ml-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
        <Image
          src={feature.iconPath}
          alt={feature.title}
          fill
          className="object-contain drop-shadow-lg"
          unoptimized
          loading="lazy"
        />
      </div>
    </div>
  );
}

function TallLayout({ feature }: { feature: (typeof features)[number] }) {
  return (
    <div className="relative z-10 h-full flex flex-col p-6 sm:p-8 min-h-[280px] sm:min-h-0">
      <span className="inline-block text-sm font-semibold text-white/55 tracking-[0.15em] mb-3">
        {feature.number}
      </span>
      <div className="flex-1 flex items-center justify-center py-6">
        <div className="w-28 h-28 sm:w-36 sm:h-36 relative transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
          <Image
            src={feature.iconPath}
            alt={feature.title}
            fill
            className="object-contain drop-shadow-lg"
            unoptimized
            loading="lazy"
          />
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">
          {feature.title}
        </h3>
        <p className="text-sm text-white/80 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </div>
  );
}

function CompactLayout({ feature }: { feature: (typeof features)[number] }) {
  return (
    <div className="relative z-10 h-full flex flex-col p-6 min-h-[220px]">
      <div className="flex items-start justify-between mb-auto">
        <span className="inline-block text-sm font-semibold text-white/55 tracking-[0.15em]">
          {feature.number}
        </span>
        <div className="w-14 h-14 sm:w-16 sm:h-16 relative transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
          <Image
            src={feature.iconPath}
            alt={feature.title}
            fill
            className="object-contain drop-shadow-lg"
            unoptimized
            loading="lazy"
          />
        </div>
      </div>
      <div className="mt-auto">
        <h3 className="text-2xl font-bold text-white mb-1.5">
          {feature.title}
        </h3>
        <p className="text-[13px] text-white/80 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </div>
  );
}
