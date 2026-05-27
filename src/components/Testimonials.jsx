import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    quote:
      'Murali Sweets is our go-to for every festival. The Kaju Katli is unmatched in all of Guntur.',
    author: 'Priya R.',
    location: 'Kothapeta',
  },
  {
    quote:
      'The Ghee Mysurpak just dissolves the moment it touches your tongue. Absolute perfection.',
    author: 'Ravi K.',
    location: 'Guntur',
  },
  {
    quote:
      'We order Rasgulla and Gulab Jamun for every family occasion. Never disappoints.',
    author: 'Anitha M.',
    location: 'Brodipet',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Testimonials() {
  return (
    <section className="bg-offwhite bg-sweet-pattern py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="font-heading text-maroon text-3xl md:text-4xl font-bold text-center mb-12"
        >
          What Guntur Says
        </motion.h2>

        {/* Desktop: grid, Mobile: horizontal scroll */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6 overflow-x-auto md:overflow-visible snap-x md:snap-none hide-scrollbar"
          style={{ gridAutoFlow: 'column' }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-card rounded-xl p-6 border-l-4 border-l-gold shadow-sm min-w-[300px] md:min-w-0 snap-center"
            >
              {/* Quote Mark */}
              <span className="font-heading text-5xl text-maroon/20 leading-none block mb-2">
                &ldquo;
              </span>

              {/* Quote Text */}
              <p className="text-text-primary text-base leading-relaxed italic">
                {t.quote}
              </p>

              {/* Stars */}
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, si) => (
                  <FaStar key={si} className="text-gold text-sm" />
                ))}
              </div>

              {/* Author */}
              <p className="font-heading text-maroon font-semibold text-sm mt-3">
                {t.author}
              </p>
              <p className="text-text-secondary text-xs">{t.location}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Write a Review CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="https://share.google/bS46uVZQGStomfR1b"
            target="_blank"
            rel="noopener noreferrer"
            id="write-review-btn"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-maroon text-cream font-heading font-semibold text-base rounded-full shadow-lg hover:shadow-xl hover:bg-maroon-deep hover:-translate-y-0.5 transition-all duration-300 border border-gold/20"
          >
            <FaStar className="text-gold text-lg" />
            Write a Review
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          <p className="text-text-secondary text-sm mt-3">
            Share your experience on Google Reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}
