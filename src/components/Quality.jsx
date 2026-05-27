import { motion } from 'framer-motion';
import { FaClock, FaGem, FaBookOpen, FaShieldAlt } from 'react-icons/fa';

const pillars = [
  {
    icon: FaClock,
    title: 'Made Fresh Daily',
    desc: 'Prepared every morning, no preservatives, no day-old stock',
  },
  {
    icon: FaGem,
    title: 'Premium Ingredients',
    desc: 'Pure ghee, fresh milk, select dry fruits sourced with care',
  },
  {
    icon: FaBookOpen,
    title: 'Traditional Recipes',
    desc: 'Authentic family recipes passed through generations',
  },
  {
    icon: FaShieldAlt,
    title: 'Hygienic Process',
    desc: 'Clean preparation environment, handled with care at every step',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Quality() {
  return (
    <section id="quality" className="bg-maroon bg-sweet-pattern py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="font-heading text-cream text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Why Guntur Trusts Us
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="bg-[rgba(255,255,255,0.08)] border border-[rgba(193,154,91,0.3)] rounded-xl p-6 text-center hover:bg-[rgba(255,255,255,0.12)] transition-colors"
              >
                <Icon className="text-gold text-4xl mx-auto mb-4" />
                <h3 className="font-heading text-gold text-lg font-semibold mb-2">
                  {pillar.title}
                </h3>
                <p className="text-cream/80 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
