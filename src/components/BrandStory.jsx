import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};



export default function BrandStory() {
  return (
    <section id="story" className="bg-maroon-deep bg-sweet-pattern py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 items-center"
      >
        {/* Left column — text (60% = 3/5) */}
        <div className="md:col-span-3">
          <h2 className="font-heading text-gold text-3xl md:text-4xl font-bold mb-8">
            A Tradition of Sweetness
          </h2>
          <div className="space-y-5 text-cream text-base leading-relaxed">
            <p>
              At Murali Sweets, every piece is made with a devotion that goes
              beyond recipes. Named after Krishna&apos;s beloved bansuri, the flute
              that filled Vrindavan with melody, our sweets carry that same
              spirit: pure, soulful, and crafted with love.
            </p>
            <p>
              We believe sweets are not just food, they are emotions shared
              during life&rsquo;s happiest moments. Every bite is created to bring
              comfort, nostalgia, and celebration together. From festive family
              gatherings to simple evening cravings, our sweets are made to feel
              familiar, rich, and memorable, carrying the warmth of tradition in
              every piece.
            </p>
            <p>
              Serving Guntur from the heart of Kothapeta, opposite the
              Shivalayam, since our founding, Murali Sweets has been the trusted
              choice for celebrations, festivals, and everyday joy.
            </p>
          </div>
        </div>

        {/* Right column — Krishna hands and flute image (40% = 2/5) */}
        <div className="md:col-span-2 hidden md:flex items-center justify-center">
          <motion.img
            src="/krishna_flute.png"
            alt="Lord Krishna's Hands holding a realistic horizontal flute"
            className="w-full max-w-[340px] md:max-w-md object-contain hover:scale-[1.03] transition-transform duration-500 cursor-pointer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </motion.div>
    </section>
  );
}
