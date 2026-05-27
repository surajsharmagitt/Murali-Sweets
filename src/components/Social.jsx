import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaWhatsapp, FaArrowRight } from 'react-icons/fa';

const socials = [
  {
    icon: FaInstagram,
    platform: 'Instagram',
    action: 'Follow on Instagram',
    color: '#E1306C',
    link: 'https://instagram.com',
  },
  {
    icon: FaFacebookF,
    platform: 'Facebook',
    action: 'Follow on Facebook',
    color: '#1877F2',
    link: 'https://facebook.com',
  },
  {
    icon: FaWhatsapp,
    platform: 'WhatsApp',
    action: 'Chat & Order',
    color: '#25D366',
    link: 'https://wa.me/919985650303',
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

export default function Social() {
  return (
    <section className="bg-cream bg-sweet-pattern py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-maroon text-3xl md:text-4xl font-bold">
            Follow Our Journey
          </h2>
          <p className="text-text-secondary mt-3 max-w-2xl mx-auto text-base">
            Behind every sweet is a story. Follow us for new arrivals, festival
            specials and daily freshness.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.platform}
                variants={cardVariants}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card rounded-xl p-8 text-center border border-[rgba(193,154,91,0.3)] cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg hover:border-gold group block"
              >
                <Icon
                  className="text-5xl mx-auto mb-4 transition-transform group-hover:scale-110"
                  style={{ color: social.color }}
                />
                <h3 className="font-heading text-text-primary text-lg font-semibold">
                  {social.platform}
                </h3>
                <p className="text-text-secondary text-sm mt-1">
                  {social.action}
                </p>
                <FaArrowRight className="text-gold mx-auto mt-4 text-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
