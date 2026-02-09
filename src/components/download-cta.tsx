"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function DownloadCTA() {
  return (
    <section className="py-20 lg:py-28 bg-warm-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative bg-navy-900 rounded-3xl overflow-hidden"
        >
          {/* Decorative gradients */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-article-der/15 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-article-die/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-article-das/8 rounded-full blur-3xl" />
          </div>

          <div className="relative px-8 py-14 sm:px-14 sm:py-16 lg:px-20 lg:py-20 text-center">
            {/* Floating article pills */}
            <div className="flex justify-center gap-2.5 mb-6">
              <motion.span
                animate={{ y: [-3, 3, -3] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="bg-article-der/20 text-article-der font-bold px-3.5 py-1 rounded-full text-sm"
              >
                der
              </motion.span>
              <motion.span
                animate={{ y: [3, -3, 3] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="bg-article-die/20 text-article-die font-bold px-3.5 py-1 rounded-full text-sm"
              >
                die
              </motion.span>
              <motion.span
                animate={{ y: [-2, 4, -2] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="bg-article-das/20 text-article-das font-bold px-3.5 py-1 rounded-full text-sm"
              >
                das
              </motion.span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Ready to master
              <br />
              German articles?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-navy-300 max-w-md mx-auto">
              Download Artikel for free and start learning today. No account
              needed, no subscription required.
            </p>

            {/* Download button */}
            <div className="mt-8 flex justify-center">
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
            </div>

            {/* Stats row */}
            <div className="mt-10 flex items-center justify-center gap-8 sm:gap-12">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-white">
                  1000+
                </div>
                <div className="text-xs text-navy-400 mt-0.5">Words</div>
              </div>
              <div className="w-px h-8 bg-navy-700" />
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-white">
                  50+
                </div>
                <div className="text-xs text-navy-400 mt-0.5">Categories</div>
              </div>
              <div className="w-px h-8 bg-navy-700" />
              <div className="text-center">
                <div className="flex items-center gap-1 justify-center">
                  <span className="text-xl sm:text-2xl font-bold text-white">
                    5.0
                  </span>
                  <svg
                    className="w-4 h-4 text-amber-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="text-xs text-navy-400 mt-0.5">Rating</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
