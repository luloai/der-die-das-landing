"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const stats = [
  { value: "1000+", label: "Words" },
  { value: "50+", label: "Categories" },
  { value: "5.0", label: "Rating", hasStar: true },
];

export function DownloadCTA() {
  return (
    <section className="relative py-20 lg:py-28 bg-navy-900 overflow-hidden">
      {/* Subtle background gradients — matching hero style */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[15%] w-[500px] h-[500px] bg-article-der/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-[10%] w-[400px] h-[400px] bg-article-die/[0.04] rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-article-das/[0.03] rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header — consistent with Features / How it works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-semibold text-navy-400 uppercase tracking-wider">
            Get Started
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Ready to master{" "}
            <span className="text-gradient">German articles</span>?
          </h2>
          <p className="mt-4 text-lg text-navy-300">
            Download Artikel for free and start learning today. No account
            needed, no subscription required.
          </p>
        </motion.div>

        {/* Download button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-9 flex justify-center"
        >
          <a
            href="https://apps.apple.com/de/app/artikel-der-die-das/id6752939441"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
          >
            <Image
              src="/images/appstore/Download_on_the_App_Store_Badge_US-UK_RGB_wht_092917.svg"
              alt="Download on the App Store"
              width={180}
              height={60}
              className="h-[52px] w-auto"
            />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-14 flex items-center justify-center gap-8 sm:gap-14"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-8 sm:gap-14">
              {i > 0 && <div className="w-px h-10 bg-navy-700/60" />}
              <div className="text-center">
                <div className="flex items-center gap-1.5 justify-center">
                  <span className="text-2xl sm:text-3xl font-bold text-white">
                    {stat.value}
                  </span>
                  {stat.hasStar && (
                    <svg
                      className="w-5 h-5 text-amber-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  )}
                </div>
                <div className="text-sm text-navy-400 mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
