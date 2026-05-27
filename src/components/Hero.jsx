import { motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero() {
  const scrollToLocation = (e) => {
    e.preventDefault();
    const el = document.querySelector('#location');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative px-4 bg-sweet-pattern"
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(193,154,91,0.08) 0%, #FDF6E3 70%)',
      }}
    >
      {/* Shree Badge */}
      <motion.div
        {...fadeUp(0)}
        className="w-20 h-20 rounded-full bg-maroon-deep border-2 border-gold flex flex-col items-center justify-center mb-8"
      >
        <span className="text-white text-2xl font-bold leading-none">श्री</span>
        <span className="text-gold text-[10px] tracking-widest uppercase mt-0.5">
          SHREE
        </span>
      </motion.div>

      {/* MURALI - Main heading (only h1 on the page) */}
      <motion.h1
        {...fadeUp(0.15)}
        className="font-heading text-maroon font-bold text-6xl md:text-8xl lg:text-[96px] leading-none tracking-tight"
      >
        MURALI
      </motion.h1>

      {/* Gold divider line */}
      <motion.div
        {...fadeUp(0.3)}
        className="w-[200px] h-[1px] bg-gold my-5"
      />

      {/* SWEETS */}
      <motion.p
        {...fadeUp(0.3)}
        className="text-gold text-2xl md:text-[28px] font-medium tracking-[0.3em] uppercase"
      >
        SWEETS
      </motion.p>

      {/* Tagline */}
      <motion.p
        {...fadeUp(0.45)}
        className="text-text-secondary text-lg italic mt-4 font-body"
      >
        Har Bite Pure Delight.
      </motion.p>

      {/* Sub-tagline */}
      <motion.p
        {...fadeUp(0.5)}
        className="text-text-secondary/60 text-sm mt-1"
      >
        Pure Ingredients · Pure Happiness
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        {...fadeUp(0.6)}
        className="flex flex-col sm:flex-row gap-4 mt-10 items-center justify-center"
      >
        <a
          href="https://wa.me/919985650303"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white hover:bg-[#20ba5a] shadow-[0_4px_20px_rgba(37,211,102,0.35)] px-8 py-3.5 rounded-full font-bold text-base flex items-center justify-center gap-2.5 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer text-center"
        >
          <FaWhatsapp className="text-xl" />
          Order on WhatsApp
        </a>
        <a
          href="#location"
          onClick={scrollToLocation}
          className="border-2 border-maroon text-maroon px-8 py-3.5 rounded-full font-semibold text-base hover:bg-maroon/5 transition-all hover:scale-[1.02] cursor-pointer text-center"
        >
          Visit Our Store
        </a>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <FiChevronDown className="text-gold/60 text-2xl" />
      </motion.div>
    </section>
  );
}
