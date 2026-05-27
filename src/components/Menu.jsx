import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import menu from '../data/menu';
import ItemDetailModal from './ItemDetailModal';

const categoryColors = {
  'Kaju Sweets': 'rgba(193,154,91,0.15)',
  'Kalakand': 'rgba(255,215,0,0.12)',
  'Kova Sweets': 'rgba(255,165,0,0.12)',
  'Peda & Burfi': 'rgba(200,200,200,0.2)',
  'Halwa': 'rgba(139,90,43,0.15)',
  'Chikki': 'rgba(218,165,32,0.15)',
  'Laddu': 'rgba(255,215,0,0.12)',
  'Mysurpak': 'rgba(255,223,0,0.12)',
  'Ariselu': 'rgba(210,180,140,0.2)',
  'Malpuri': 'rgba(210,180,140,0.15)',
  'Bengali Sweets': 'rgba(255,182,193,0.15)',
  'Jangiri': 'rgba(255,140,0,0.15)',
  'Bobbatlu': 'rgba(222,184,135,0.2)',
  'Kaja & Kajikai': 'rgba(218,165,32,0.15)',
  'Badusha': 'rgba(210,105,30,0.15)',
  'Dry Fruits': 'rgba(139,90,43,0.12)',
  'Boondi': 'rgba(255,215,0,0.12)',
  'Papidi': 'rgba(222,184,135,0.15)',
  'Special': 'rgba(193,154,91,0.2)',
  'Hot & Savory': 'rgba(220,20,60,0.1)',
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.03, duration: 0.4, ease: 'easeOut' },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function Menu({ searchQuery, setSearchQuery }) {
  const [primaryCategory, setPrimaryCategory] = useState('All');
  const [subCategory, setSubCategory] = useState('All Items');
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const primaryOptions = [
    { id: 'All', label: 'All', icon: '🍽️' },
    { id: 'Sweets', label: 'Sweets', icon: '🍬' },
    { id: 'Hots', label: 'Hots', icon: '🌶️' },
  ];

  const subCategoryOptions = useMemo(() => {
    if (primaryCategory === 'All') {
      return ['All Items', 'Sweets', 'Hots'];
    } else if (primaryCategory === 'Sweets') {
      return ['All Sweets', 'Kaju & Dry Fruit', 'Milk & Kova', 'Traditional & Ghee', 'Halwa & Chikki', 'Bengali Sweets'];
    } else {
      return [
        'All Hots',
        'Mixtures',
        'Boondhi',
        'Chekkalu',
        'Murukulu',
        'Chakralu',
        'Pakodi',
        'Pusa',
        'Chips',
        'Samosa & Kachori',
        'Gavvalu',
        'Atukulu Snacks',
        'Hot Specials',
        'Dry Fruit Namkeen',
        'Traditional Snacks',
        'Fried Snacks',
        'Crispy Specials'
      ];
    }
  }, [primaryCategory]);

  const handlePrimaryChange = (category) => {
    setPrimaryCategory(category);
    if (category === 'All') {
      setSubCategory('All Items');
    } else if (category === 'Sweets') {
      setSubCategory('All Sweets');
    } else if (category === 'Hots') {
      setSubCategory('All Hots');
    }
  };

  const subcategoryMap = {
    'Kaju Sweets': 'Kaju & Dry Fruit',
    'Dry Fruits': 'Kaju & Dry Fruit',
    'Kalakand': 'Milk & Kova',
    'Kova Sweets': 'Milk & Kova',
    'Peda & Burfi': 'Milk & Kova',
    'Bengali Sweets': 'Bengali Sweets',
    'Halwa': 'Halwa & Chikki',
    'Chikki': 'Halwa & Chikki',
    'Papidi': 'Halwa & Chikki',
    'Laddu': 'Traditional & Ghee',
    'Mysurpak': 'Traditional & Ghee',
    'Ariselu': 'Traditional & Ghee',
    'Malpuri': 'Traditional & Ghee',
    'Jangiri': 'Traditional & Ghee',
    'Bobbatlu': 'Traditional & Ghee',
    'Kaja & Kajikai': 'Traditional & Ghee',
    'Badusha': 'Traditional & Ghee',
    'Boondi': 'Traditional & Ghee',
    'Special': 'Traditional & Ghee',
  };

  const getHotSubcategory = (name) => {
    const lowercase = name.toLowerCase();
    if (lowercase.includes('dry fruit mixture') || lowercase.includes('dryfruit mixture') || lowercase.includes('kaju fry')) {
      return 'Dry Fruit Namkeen';
    }
    if (lowercase.includes('mixture')) return 'Mixtures';
    if (lowercase.includes('boondhi') || lowercase.includes('boondi')) return 'Boondhi';
    if (lowercase.includes('chekka') || lowercase.includes('chekodi') || lowercase.includes('tapala')) {
      if (lowercase.includes('chekodi')) return 'Crispy Specials';
      return 'Chekkalu';
    }
    if (lowercase.includes('muruku') || lowercase.includes('murukulu')) return 'Murukulu';
    if (lowercase.includes('chakra') || lowercase.includes('chakralu')) return 'Chakralu';
    if (lowercase.includes('pakodi')) return 'Pakodi';
    if (lowercase.includes('pusa')) return 'Pusa';
    if (lowercase.includes('chips')) return 'Chips';
    if (lowercase.includes('samosa') || lowercase.includes('kachori')) return 'Samosa & Kachori';
    if (lowercase.includes('gavvalu')) return 'Gavvalu';
    if (lowercase.includes('atukulu')) return 'Atukulu Snacks';
    if (lowercase.includes('cornflex') || lowercase.includes('dalmudi') || lowercase.includes('bajji')) return 'Hot Specials';
    if (lowercase.includes('vennundalu')) return 'Traditional Snacks';
    if (lowercase.includes('vadalu') || lowercase.includes('bonda')) return 'Fried Snacks';
    if (lowercase.includes('kaja') || lowercase.includes('bakarwadi')) return 'Crispy Specials';
    return 'Traditional Snacks';
  };

  const filteredItems = useMemo(() => {
    return menu.filter((item) => {
      const isHot = item.category === 'Hot & Savory';

      // Primary filter
      if (primaryCategory === 'Sweets' && isHot) return false;
      if (primaryCategory === 'Hots' && !isHot) return false;

      // Secondary filter
      if (primaryCategory === 'All') {
        if (subCategory === 'Sweets' && isHot) return false;
        if (subCategory === 'Hots' && !isHot) return false;
      } else if (primaryCategory === 'Sweets') {
        if (subCategory !== 'All Sweets') {
          const itemSub = subcategoryMap[item.category] || 'Traditional & Ghee';
          if (itemSub !== subCategory) return false;
        }
      } else if (primaryCategory === 'Hots') {
        if (subCategory !== 'All Hots') {
          const itemSub = getHotSubcategory(item.name);
          if (itemSub !== subCategory) return false;
        }
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = item.name.toLowerCase().includes(q);
        const matchCategory = item.category.toLowerCase().includes(q);
        const matchIngredients = item.ingredients.some(ing => ing.toLowerCase().includes(q));
        if (!matchName && !matchCategory && !matchIngredients) return false;
      }

      return true;
    });
  }, [primaryCategory, subCategory, searchQuery]);

  const recommendations = useMemo(() => {
    if (filteredItems.length > 0 || !searchQuery.trim()) return [];
    
    // Curated best sellers & new sweets (Kaju Katli, Ghee Mysorepak, Madata Kaja, Rasmalai, Potarekulu, Ghevar)
    const recommendedIds = [1, 41, 65, 135, 139, 140];
    return menu.filter(item => recommendedIds.includes(item.id)).slice(0, 6);
  }, [filteredItems, searchQuery]);

  const handleItemClick = useCallback((item) => {
    setSelectedItem(item);
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setTimeout(() => setSelectedItem(null), 300);
  }, []);

  return (
    <>
      <section id="sweets" className="bg-offwhite bg-sweet-pattern py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-10"
          >
            <h2 className="font-heading text-maroon text-3xl md:text-4xl font-bold">
              Our Sweets &amp; Savories
            </h2>
            <p className="text-text-secondary mt-2 text-base">
              Handcrafted daily with the finest ingredients — tap any item to explore
            </p>
          </motion.div>

          {/* Primary category tabs */}
          <div className="relative flex p-1.5 bg-card/65 backdrop-blur-md border border-[rgba(193,154,91,0.2)] rounded-full shadow-inner max-w-sm sm:max-w-md mx-auto mb-6 justify-between items-center">
            {primaryOptions.map((opt) => {
              const isActive = primaryCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => {
                    handlePrimaryChange(opt.id);
                    setSearchQuery('');
                  }}
                  className={`relative flex-1 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-colors duration-300 flex items-center justify-center gap-1.5 cursor-pointer z-10 ${
                    isActive ? 'text-cream font-bold' : 'text-text-secondary hover:text-maroon'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePrimaryTab"
                      className="absolute inset-0 bg-maroon rounded-full -z-10 shadow-md"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span>{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input Bar */}
          <div className="max-w-md mx-auto mb-4 relative px-2">
            <div className="relative">
              <input
                id="menu-search-input"
                type="text"
                placeholder="Search sweets, savories, or ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-full border border-gold/30 bg-card/80 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 shadow-sm transition-all text-sm font-medium"
              />
              <FaSearch className="absolute left-4.5 top-1/2 -translate-y-1/2 text-gold text-base" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary/60 hover:text-maroon text-xs font-bold cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>



          {/* Secondary subcategory pills */}
          <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pb-3 justify-center flex-wrap mb-10 max-w-4xl mx-auto px-2 sm:px-4">
            {subCategoryOptions.map((sub) => {
              const isActive = subCategory === sub;
              return (
                <button
                  key={sub}
                  onClick={() => {
                    setSubCategory(sub);
                    setSearchQuery('');
                  }}
                  className={`px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer whitespace-nowrap duration-200 ${
                    isActive
                      ? 'bg-gold/15 border-gold text-maroon shadow-sm scale-[1.03]'
                      : 'bg-card/50 border-gold/15 text-text-secondary hover:bg-gold/5 hover:border-gold/30'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>

          {/* Card Grid */}
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    custom={i}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    onClick={() => handleItemClick(item)}
                    className="bg-card border border-[rgba(193,154,91,0.3)] rounded-xl overflow-hidden hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1"
                  >
                    {/* Image */}
                    <div className="relative h-36 sm:h-44 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.style.background =
                            categoryColors[item.category] || 'rgba(193,154,91,0.1)';
                          const fallback = document.createElement('div');
                          fallback.className = 'w-full h-full flex items-center justify-center text-4xl';
                          fallback.textContent = item.category === 'Hot & Savory' ? '🌶️' : '🍬';
                          e.target.parentElement.appendChild(fallback);
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Info */}
                    <div className="p-3 sm:p-4">
                      <h3 className="font-heading text-maroon text-sm sm:text-base font-semibold leading-tight line-clamp-2">
                        {item.name}
                      </h3>
                      <span
                        className="inline-block mt-2 text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-medium"
                        style={{
                          backgroundColor:
                            categoryColors[item.category] || 'rgba(193,154,91,0.1)',
                          color: '#5C3D2E',
                        }}
                      >
                        {item.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            searchQuery.trim() && (
              <div className="text-center py-12 max-w-xl mx-auto">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="font-heading text-maroon text-xl font-bold mb-2">No Items Match Your Search</h3>
                <p className="text-text-secondary text-sm mb-10 leading-relaxed">
                  We couldn&apos;t find anything matching &quot;{searchQuery}&quot;. Try a different term or browse our popular recommendations below:
                </p>
                
                <div className="text-left">
                  <h4 className="font-heading text-gold text-lg font-bold mb-6 text-center border-b border-gold/15 pb-2">
                    Recommended for You
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                    {recommendations.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        onClick={() => handleItemClick(item)}
                        className="bg-card border border-[rgba(193,154,91,0.3)] rounded-xl overflow-hidden hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1"
                      >
                        <div className="relative h-28 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-3">
                          <h5 className="font-heading text-maroon text-xs sm:text-sm font-semibold leading-tight line-clamp-2">
                            {item.name}
                          </h5>
                          <span
                            className="inline-block mt-1.5 text-[9px] px-2 py-0.5 rounded-full font-medium"
                            style={{
                              backgroundColor: categoryColors[item.category] || 'rgba(193,154,91,0.1)',
                              color: '#5C3D2E',
                            }}
                          >
                            {item.category}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* Detail Modal */}
      <ItemDetailModal
        item={selectedItem}
        isOpen={modalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
