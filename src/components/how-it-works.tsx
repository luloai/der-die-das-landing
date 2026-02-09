"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Choose a Category",
    description:
      "Browse through categories like Wohnung, Essen, or Natur. Favorite the ones you use most to build your personalized study list.",
    icon: "/images/icon_1.svg",
    color: "bg-article-der",
    lightColor: "bg-article-der/10",
    textColor: "text-article-der",
  },
  {
    number: "2",
    title: "Learn the Article",
    description:
      "Each word card shows the correct article (der, die, das), the plural form, and audio pronunciation. Swipe through to learn them all.",
    icon: "/images/icon_3.svg",
    color: "bg-article-die",
    lightColor: "bg-article-die/10",
    textColor: "text-article-die",
  },
  {
    number: "3",
    title: "Practice & Remember",
    description:
      "Test yourself with the practice mode. The more you practice, the better you remember. Study offline, anytime, anywhere.",
    icon: "/images/icon_7.svg",
    color: "bg-article-das",
    lightColor: "bg-article-das/10",
    textColor: "text-article-das",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-sm font-semibold text-sage-600 uppercase tracking-wider">
            How it works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 tracking-tight">
            Three simple steps
          </h2>
          <p className="mt-4 text-lg text-navy-400">
            Getting started is easy. No account needed, no subscription
            required.
          </p>
        </motion.div>

        {/* Steps - Timeline layout */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[72px] left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-0.5 bg-navy-200/40" />

          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                {/* Icon circle */}
                <div className="relative mb-6 z-10">
                  <div className="w-36 h-36 rounded-full bg-white">
                    <div
                      className={`w-full h-full rounded-full ${step.lightColor} flex items-center justify-center`}
                    >
                      <Image
                        src={step.icon}
                        alt={step.title}
                        width={80}
                        height={80}
                        className="w-20 h-20"
                      />
                    </div>
                  </div>
                  {/* Step number badge */}
                  <div
                    className={`absolute -bottom-1 -right-1 w-10 h-10 rounded-full ${step.color} text-white text-sm font-bold flex items-center justify-center shadow-lg`}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-navy-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-navy-500 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
