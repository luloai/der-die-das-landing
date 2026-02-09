"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16 bg-warm-white">
      {/* Background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-[10%] w-[500px] h-[500px] bg-article-der/[0.04] rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-[5%] w-[600px] h-[600px] bg-article-die/[0.04] rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-sage-200/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left — Text */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-navy-400 text-base sm:text-lg font-medium mb-5 tracking-wide">
                The best app to learn German articles
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-navy-900">
                Master{" "}
                <span className="relative inline-block">
                  <span className="text-article-der">der</span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    viewBox="0 0 100 8"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M1 6C20 2 80 2 99 6"
                      stroke="#3b82f6"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                ,{" "}
                <span className="relative inline-block">
                  <span className="text-article-die">die</span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    viewBox="0 0 100 8"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M1 6C20 2 80 2 99 6"
                      stroke="#e84393"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                {" & "}
                <span className="relative inline-block">
                  <span className="text-article-das">das</span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    viewBox="0 0 100 8"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M1 6C20 2 80 2 99 6"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                {" "}the easy way.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-7 text-lg sm:text-xl text-navy-400 max-w-lg leading-relaxed"
            >
              Practice with 1000+ words across 50+ categories,
              hear correct pronunciation, and build your vocabulary step by step.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-5 justify-center lg:justify-start"
            >
              <a
                href="https://apps.apple.com/de/app/artikel-der-die-das/id6752939441"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                <Image
                  src="/images/appstore/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                  alt="Download on the App Store"
                  width={180}
                  height={60}
                  className="h-[52px] w-auto"
                />
              </a>
            </motion.div>
          </div>

          {/* Right — App screenshot + decorative icons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative flex justify-center items-center"
          >
            {/* Decorative icons */}
            <div className="absolute -top-12 -right-10 w-28 h-28 sm:w-36 sm:h-36 opacity-70 pointer-events-none">
              <Image src="/images/icon_3.svg" alt="" width={150} height={150} className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-10 -right-14 w-24 h-24 sm:w-32 sm:h-32 opacity-50 pointer-events-none">
              <Image src="/images/icon_5.svg" alt="" width={130} height={130} className="w-full h-auto" />
            </div>

            {/* Phone screenshots */}
            <div className="relative z-10 flex items-start gap-4 sm:gap-5">
              <div className="w-[210px] sm:w-[230px] lg:w-[250px] mt-10 shrink-0">
                <Image
                  src="/images/1.svg"
                  alt="Browse vocabulary categories"
                  width={931}
                  height={2016}
                  className="w-full h-auto drop-shadow-xl rounded-[1.5rem]"
                />
              </div>
              <div className="w-[210px] sm:w-[230px] lg:w-[250px] shrink-0">
                <Image
                  src="/images/3.svg"
                  alt="Learn articles with pronunciation"
                  width={931}
                  height={2016}
                  className="w-full h-auto drop-shadow-2xl rounded-[1.5rem]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
