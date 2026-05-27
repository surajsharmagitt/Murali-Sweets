import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';

const socialLinks = [
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: FaFacebookF, href: 'https://facebook.com', label: 'Facebook' },
  { icon: FaWhatsapp, href: 'https://wa.me/919985650303', label: 'WhatsApp' },
];

export default function Footer() {
  return (
    <footer className="bg-footer-bg py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Shree Badge */}
        <div className="w-10 h-10 rounded-full bg-maroon-deep border border-gold flex items-center justify-center mx-auto mb-3">
          <span className="text-white text-sm font-bold leading-none">श्री</span>
        </div>

        {/* Brand Name */}
        <h3 className="font-heading text-cream text-xl font-bold tracking-wider">
          MURALI SWEETS
        </h3>

        {/* Tagline */}
        <p className="text-gold/70 text-sm italic mt-2">
          Har Bite Pure Delight.
        </p>
        <p className="text-cream/40 text-xs mt-1">
          Pure Ingredients · Pure Happiness
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-cream/60 hover:text-gold transition-colors cursor-pointer text-xl"
              >
                <Icon />
              </a>
            );
          })}
        </div>

        {/* Copyright */}
        <p className="text-cream/40 text-xs mt-8">
          © 2026 Murali Sweets. All rights reserved. | Kothapeta, Guntur
        </p>
      </div>
    </footer>
  );
}
