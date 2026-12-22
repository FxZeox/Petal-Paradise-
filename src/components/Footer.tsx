import Link from 'next/link';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(145deg,#10203a,#18375f,#0f1c31)] text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(108,166,221,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(216,177,91,0.16),transparent_24%)]" />
      <div className="relative px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
            <div>
              <p className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-white/55">Petal Paradise</p>
              <h3 className="font-display text-5xl font-semibold leading-none text-white sm:text-6xl">Handcrafted blooms, styled softly.</h3>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/72">Handcrafted bracelets and fresh flower bouquets made with passion and premium materials. Each piece is unique and designed to add beauty and elegance to your life.</p>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d8b15b]">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="#home" className="text-sm font-medium text-white/72 transition hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="#products" className="text-sm font-medium text-white/72 transition hover:text-white">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="#about" className="text-sm font-medium text-white/72 transition hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="text-sm font-medium text-white/72 transition hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d8b15b]">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://wa.me/923007722700"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-white/80 transition hover:bg-white/14 hover:text-white"
                  >
                    <FaWhatsapp className="text-xl" aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 text-lg">📧</span>
                  <a href="mailto:petalpardise@gmail.com" className="text-sm font-medium text-white/72 transition hover:text-white">
                    petalpardise@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#d8b15b]">Follow Us</h4>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.tiktok.com/@petalparadise786?_r=1&_t=ZS-955rV7PhOTK"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on TikTok"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-white/80 transition hover:bg-white/14 hover:text-white"
                >
                  <SiTiktok className="text-xl" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/patelparadise786?igsh=bzVlYW9mZDczcXhw"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-white/80 transition hover:bg-white/14 hover:text-white"
                >
                  <FaInstagram className="text-xl" aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/923007722700"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-white/80 transition hover:bg-white/14 hover:text-white"
                >
                  <FaWhatsapp className="text-xl" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-white/10" />

          <div className="mt-8 text-center text-sm text-white/58 sm:mt-10">
            <p className="mb-1">© {currentYear} Petal Paradise. All rights reserved.</p>
            <p>Handcrafted bracelets and bouquets with love ✨</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
