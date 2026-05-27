import { motion } from 'framer-motion';
import { FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

export default function Location() {
  return (
    <section id="location" className="bg-maroon-deep bg-sweet-pattern py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12"
      >
        {/* Left Column — Contact Info */}
        <div>
          <h2 className="font-heading text-gold text-3xl font-bold mb-8">
            Visit Us
          </h2>

          {/* Address */}
          <div className="flex items-start gap-3 mb-6">
            <FaMapMarkerAlt className="text-gold text-xl mt-1 flex-shrink-0" />
            <div className="text-cream text-base leading-relaxed">
              <p>Shivalayam Temple opposite</p>
              <p>Main Road, Kothapeta</p>
              <p>Guntur - 522001</p>
              <p>Andhra Pradesh</p>
            </div>
          </div>

          {/* Timings */}
          <div className="flex items-start gap-3 mb-6">
            <FaClock className="text-gold text-lg mt-1 flex-shrink-0" />
            <div className="text-cream text-base leading-relaxed">
              <p>Open Daily: 8:00 AM – 10:00 PM</p>
            </div>
          </div>

          {/* Phones */}
          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3">
              <FaPhone className="text-gold text-lg" />
              <a
                href="tel:+919985650303"
                className="text-cream hover:text-gold transition-colors cursor-pointer text-base"
              >
                9985650303
              </a>
            </div>
            <div className="flex items-center gap-3">
              <FaPhone className="text-gold text-lg" />
              <a
                href="tel:+919000036461"
                className="text-cream hover:text-gold transition-colors cursor-pointer text-base"
              >
                9000036461
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 mb-6">
            <FaEnvelope className="text-gold text-lg" />
            <a
              href="mailto:muralisweets575@gmail.com"
              className="text-cream hover:text-gold transition-colors cursor-pointer text-base"
            >
              muralisweets575@gmail.com
            </a>
          </div>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919985650303"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity cursor-pointer mt-2"
          >
            <FaWhatsapp className="text-xl" />
            Order on WhatsApp
          </a>
        </div>

        {/* Right Column — Google Maps */}
        <div className="rounded-xl overflow-hidden border-2 border-[rgba(193,154,91,0.4)]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.6!2d80.4497!3d16.3067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a754b3e4a5b33%3A0x2e8e2c6c3f4d5a6b!2sMurali%20Sweets%2C%20Kothapeta%2C%20Guntur!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Murali Sweets Location — Kothapeta, Guntur"
            className="w-full"
          />
          {/* Fallback link if embed doesn't load correctly */}
          <a
            href="https://share.google/tx6kRDDt8LIj36PWd"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-maroon text-cream text-center py-3 text-sm font-medium hover:bg-maroon/90 transition-colors cursor-pointer"
          >
            <FaMapMarkerAlt className="inline mr-2" />
            Open in Google Maps
          </a>
        </div>
      </motion.div>
    </section>
  );
}
