import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/images/logo.svg"
                alt="Artikel logo"
                width={32}
                height={32}
                className="w-8 h-8 rounded-lg"
              />
              <span className="font-semibold text-lg">Artikel</span>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed max-w-xs">
              The best way to learn German articles der, die, das. Practice with
              1000+ words and build your vocabulary.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-navy-300 mb-4">
              App
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#features"
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#screenshots"
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  Screenshots
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="https://apps.apple.com/de/app/artikel-der-die-das/id6752939441"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  Download
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-navy-300 mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-navy-300 mb-4">
              Developer
            </h4>
            <ul className="space-y-3">
              <li>
                <span className="text-sm text-navy-400">
                  Made by Sara Ortiz Drada
                </span>
              </li>
              <li>
                <a
                  href="https://apps.apple.com/de/app/artikel-der-die-das/id6752939441"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  App Store Page
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-navy-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-400">
            &copy; {new Date().getFullYear()} Lulo. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-navy-500">
            <span className="text-article-der font-medium">der</span>
            <span className="text-navy-600">&middot;</span>
            <span className="text-article-die font-medium">die</span>
            <span className="text-navy-600">&middot;</span>
            <span className="text-article-das font-medium">das</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
