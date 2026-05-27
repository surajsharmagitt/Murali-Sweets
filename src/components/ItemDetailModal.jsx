import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaTimes, FaWhatsapp, FaLeaf, FaHistory } from 'react-icons/fa';
import { useEffect } from 'react';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
  exit: {
    opacity: 0,
    y: 40,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

export default function ItemDetailModal({ item, isOpen, onClose }) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!item) return null;

  const whatsappMessage = encodeURIComponent(
    `Hi! I'd like to order *${item.name}* from Murali Sweets.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gold/30"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <FaTimes className="text-lg" />
            </button>

            {/* Hero Image */}
            <div className="relative h-64 sm:h-72 overflow-hidden rounded-t-2xl">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                loading="eager"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.background =
                    'linear-gradient(135deg, #6B1A1A 0%, #C19A5B 100%)';
                }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Name + Category overlay */}
              <div className="absolute bottom-4 left-6 right-16">
                <span className="inline-block bg-gold/90 text-maroon-deep text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wider">
                  {item.category}
                </span>
                <h2 className="font-heading text-white text-2xl sm:text-3xl font-bold drop-shadow-lg">
                  {item.name}
                </h2>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* ── Indian Tradition Section ── */}
              <div className="bg-maroon-deep/5 border border-maroon/10 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <FaHistory className="text-maroon text-lg" />
                  <h3 className="font-heading text-maroon text-lg font-bold">
                    In Indian Tradition
                  </h3>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.tradition}
                </p>
              </div>

              {/* ── Ingredients Section ── */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FaLeaf className="text-green-700 text-lg" />
                  <h3 className="font-heading text-maroon text-lg font-bold">
                    Ingredients
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients?.map((ingredient, i) => (
                    <span
                      key={i}
                      className="bg-gold/10 text-text-primary text-sm px-3 py-1.5 rounded-full border border-gold/20 font-medium"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── Reviews Section ── */}
              {item.reviews && item.reviews.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <FaStar className="text-gold text-lg" />
                    <h3 className="font-heading text-maroon text-lg font-bold">
                      Customer Reviews
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {item.reviews.map((review, i) => (
                      <div
                        key={i}
                        className="bg-offwhite rounded-lg p-4 border border-gold/10"
                      >
                        {/* Stars */}
                        <div className="flex gap-0.5 mb-2">
                          {[...Array(5)].map((_, si) => (
                            <FaStar
                              key={si}
                              className={`text-xs ${
                                si < review.rating
                                  ? 'text-gold'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        {/* Quote */}
                        <p className="text-text-primary text-sm italic leading-relaxed">
                          &ldquo;{review.text}&rdquo;
                        </p>
                        {/* Author */}
                        <p className="text-text-secondary text-xs mt-2 font-semibold">
                          — {review.author}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Order on WhatsApp CTA ── */}
              <a
                href={`https://wa.me/919985650303?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white px-6 py-4 rounded-xl font-semibold text-base hover:bg-[#1da851] transition-all hover:scale-[1.01] cursor-pointer shadow-lg"
              >
                <FaWhatsapp className="text-2xl" />
                Order {item.name} on WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
