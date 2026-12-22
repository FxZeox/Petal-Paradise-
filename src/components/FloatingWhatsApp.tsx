'use client';

import { usePathname } from 'next/navigation';
import { FaWhatsapp } from 'react-icons/fa';

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const orderMessage = encodeURIComponent(
    'Hi Petal Paradise, I want to order a bracelet or bouquet.'
  );

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <a
      href={`https://wa.me/923007722700?text=${orderMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#36d46f,#1eb85b)] text-white shadow-[0_20px_40px_rgba(37,211,102,0.38)] transition-all duration-300 hover:scale-110 hover:shadow-[0_24px_48px_rgba(37,211,102,0.46)] animate-float-gentle"
    >
      <FaWhatsapp className="text-3xl" aria-hidden="true" />
    </a>
  );
}
