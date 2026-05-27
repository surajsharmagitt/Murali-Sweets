// Premium Indian sweet & savory images from Unsplash (free commercial use)
// Each item has: image, ingredients, tradition (Indian cultural context), and reviews

const menu = [
  // ═══════════════════════════════════════════
  // KAJU SWEETS
  // ═══════════════════════════════════════════
  // ═══════════════════════════════════════════
  // KAJU SWEETS
  // ═══════════════════════════════════════════

  {
    id: 1,
    name: "Kaju Katli",
    category: "Kaju Sweets",
    image: "/kaju_katli.jpg",
    ingredients: ["Cashew Nuts", "Sugar", "Pure Ghee", "Cardamom Powder", "Edible Silver Leaf (Vark)"],
    tradition: "Kaju Katli is the undisputed king of Indian mithai. A symbol of prosperity and celebration, it is the most gifted sweet during Diwali across India. The diamond-shaped pieces adorned with edible silver foil represent purity and auspiciousness in Indian tradition.",
    reviews: [
      { author: "Priya R.", rating: 5, text: "Best Kaju Katli in all of Guntur! Melts in your mouth." },
      { author: "Venkat S.", rating: 5, text: "We buy only from Murali Sweets for every Diwali. Unmatched quality!" },
      { author: "Lakshmi D.", rating: 4, text: "Rich cashew flavor and perfect sweetness. A must-try!" }
    ]
  },

  {
    id: 2,
    name: "Badam Katli",
    category: "Kaju Sweets",
    image: "/badam_katli.jpg",
    ingredients: ["Almonds", "Sugar", "Pure Ghee", "Saffron", "Cardamom", "Edible Silver Leaf"],
    tradition: "Badam Katli traces its roots to the royal kitchens of Rajasthan and Hyderabad. Almonds, known as 'Badam' in Hindi, are considered brain food in Ayurveda. This sweet is traditionally offered during Navratri and wedding ceremonies as a symbol of wisdom and good health.",
    reviews: [
      { author: "Ramesh K.", rating: 5, text: "The saffron aroma is heavenly. Tastes like a royal treat!" },
      { author: "Sunita P.", rating: 5, text: "Perfect texture — not too soft, not too firm. Pure almond goodness." }
    ]
  },

  {
    id: 3,
    name: "Kaju Items",
    category: "Kaju Sweets",
    image: "/kaju_items.jpg",
    ingredients: ["Cashew Nuts", "Sugar", "Ghee", "Milk Powder", "Cardamom", "Pistachios"],
    tradition: "Cashew-based sweets became popular in India with the Portuguese influence in Goa. Over centuries, Indian halwais perfected the art of crafting cashew into diverse shapes — rolls, diamonds, and artistic molds — making them centerpieces of festival gift boxes.",
    reviews: [
      { author: "Anil M.", rating: 5, text: "The variety of kaju items is amazing. Each one is unique!" },
      { author: "Deepa V.", rating: 4, text: "Fresh and rich. Perfect for gifting." }
    ]
  },

  {
    id: 4,
    name: "Kaju D/F Items",
    category: "Kaju Sweets",
    image: "/kaju_df_item.jpg",
    ingredients: ["Cashew Nuts", "Almonds", "Pistachios", "Dried Figs", "Sugar", "Ghee", "Saffron"],
    tradition: "The fusion of dry fruits with cashew base is a modern Indian innovation that celebrates abundance. These premium sweets are traditionally exchanged during business dealings and corporate Diwali celebrations, symbolizing prosperity and mutual respect.",
    reviews: [
      { author: "Suresh B.", rating: 5, text: "The dry fruit filling makes it extra special. Premium quality!" },
      { author: "Kavitha R.", rating: 5, text: "Bought for corporate gifting. Everyone loved them!" }
    ]
  },

  {
    id: 5,
    name: "Kaju Honey Badam",
    category: "Kaju Sweets",
    image: "/kaju_honey_badam.jpg",
    ingredients: ["Cashew Nuts", "Almonds", "Honey", "Ghee", "Cardamom", "Saffron Strands"],
    tradition: "Honey has been used in Indian sweets since Vedic times when it was considered amrit (nectar of the gods). Combining honey with cashew and almond creates a sweet that is both indulgent and rooted in Ayurvedic principles of balanced nutrition.",
    reviews: [
      { author: "Meena L.", rating: 5, text: "The honey adds such a wonderful natural sweetness!" },
      { author: "Harish G.", rating: 4, text: "Unique combination. You can taste the quality honey." }
    ]
  },

  {
    id: 6,
    name: "Kaju Pakam",
    category: "Kaju Sweets",
    image: "/kaju_pakam.jpg",
    ingredients: ["Cashew Nuts", "Sugar Syrup", "Ghee", "Cardamom", "Rose Water"],
    tradition: "Pakam refers to the sugar syrup consistency — a technique mastered over generations by Telugu halwais. Getting the 'pakam' right is the secret to perfect sweets, and Kaju Pakam showcases this art at its finest with its glossy, perfectly set texture.",
    reviews: [
      { author: "Rajesh T.", rating: 5, text: "The sugar syrup coating is perfection. True artistry!" },
      { author: "Padma N.", rating: 4, text: "Authentic Telugu sweet. Reminds me of my grandmother's kitchen." }
    ]
  },

  {
    id: 7,
    name: "Kaju Bites",
    category: "Kaju Sweets",
    image: "/kaju_bites.jpg",
    ingredients: ["Cashew Nuts", "Sugar", "Ghee", "Milk", "Cardamom"],
    tradition: "Bite-sized sweets hold a special place in Indian snacking culture. From temple prasadam to chai-time treats, small sweet morsels have always been a way to share joy without excess. Kaju Bites are the modern avatar of this timeless tradition.",
    reviews: [
      { author: "Sravani K.", rating: 5, text: "Perfect bite-sized pieces! Great for evening tea." },
      { author: "Mohan R.", rating: 4, text: "Kids love them! Pop-in-mouth size with rich taste." }
    ]
  },

  // ═══════════════════════════════════════════
  // DRY FRUITS
  // ═══════════════════════════════════════════

  {
    id: 71,
    name: "Badam Bites",
    category: "Dry Fruits",
    image: "/badam_bites.jpg",
    ingredients: ["Almonds", "Sugar", "Ghee", "Cardamom", "Saffron"],
    tradition: "Almonds (Badam) hold a revered place in Indian wellness traditions. Ayurveda prescribes soaked almonds as brain food, and almond-based sweets are given to children during exam seasons. Badam Bites combine this nutritional wisdom with the joy of mithai.",
    reviews: [
      { author: "Harini S.", rating: 5, text: "Pure almond goodness in every bite!" },
      { author: "Suresh V.", rating: 5, text: "Healthy and delicious. A great gift option!" }
    ]
  },

  {
    id: 72,
    name: "Pista Bites",
    category: "Dry Fruits",
    image: "/pista_bites.jpg",
    ingredients: ["Pistachios", "Sugar", "Ghee", "Cardamom", "Rose Water"],
    tradition: "Pistachios came to India through Persian trade routes and became a symbol of luxury in Indian cuisine. The vibrant green color of pistachios is associated with new beginnings, making pista sweets popular during Gudi Padwa and Ugadi celebrations.",
    reviews: [
      { author: "Kamini R.", rating: 5, text: "The pistachio flavor is so rich and natural!" },
      { author: "Praveen M.", rating: 4, text: "Beautiful green color and premium taste!" }
    ]
  },

  {
    id: 73,
    name: "Almond Biscuits",
    category: "Dry Fruits",
    image: "/almond_biscuits.jpg",
    ingredients: ["Almonds", "Maida Flour", "Sugar", "Butter", "Cardamom", "Vanilla"],
    tradition: "Almond Biscuits represent the blend of British colonial baking traditions with Indian flavors. Indian bakers added cardamom and extra almonds to the Western biscuit, creating a uniquely Indian treat that is now a tea-time favorite across the country.",
    reviews: [
      { author: "Meghana K.", rating: 5, text: "Crunchy and nutty! Perfect with chai." },
      { author: "Ravi P.", rating: 4, text: "The almond crunch is wonderful. Great tea-time snack!" }
    ]
  },

  {
    id: 74,
    name: "Badam Rakhi",
    category: "Dry Fruits",
    image: "/badam_rakhi.jpg",
    ingredients: ["Almonds", "Sugar", "Ghee", "Saffron", "Silver Leaf"],
    tradition: "Badam Rakhi is a special sweet shaped and decorated like a rakhi (sacred thread), prepared during the Raksha Bandhan festival. Sisters gift these edible rakhis to brothers, combining the sweetness of sibling love with the nutrition of almonds.",
    reviews: [
      { author: "Priya D.", rating: 5, text: "Such a creative concept for Raksha Bandhan! Loved it." },
      { author: "Arun K.", rating: 5, text: "My sister surprised me with this. Beautiful and delicious!" }
    ]
  },

  // ═══════════════════════════════════════════
  // KALAKAND
  // ═══════════════════════════════════════════

  {
    id: 8,
    name: "Ajmer Kalakand",
    category: "Kalakand",
    image: "/ajmer_kalakand.jpg",
    ingredients: ["Fresh Paneer", "Full Cream Milk", "Sugar", "Cardamom", "Pistachios", "Rose Water"],
    tradition: "Kalakand originated in the royal city of Alwar, Rajasthan, and was invented by Baba Thakur Das in the early 20th century. The Ajmer style uses a creamier texture and is traditionally served during Janmashtami and wedding celebrations across Rajasthan and North India.",
    reviews: [
      { author: "Anita S.", rating: 5, text: "The grainy texture is just right — authentic Rajasthani flavor!" },
      { author: "Kiran P.", rating: 5, text: "Best kalakand I've had outside Rajasthan. Truly creamy!" }
    ]
  },

  {
    id: 9,
    name: "White Kalakand",
    category: "Kalakand",
    image: "/white_kalakand.jpg",
    ingredients: ["Fresh Milk", "Paneer", "Sugar", "Cardamom Powder", "Pistachios"],
    tradition: "White Kalakand is the purest form of this milk-based delicacy, where the natural whiteness of fresh paneer is preserved. In Indian culture, white sweets symbolize purity and are often chosen for Satyanarayan Puja and religious ceremonies.",
    reviews: [
      { author: "Vijay K.", rating: 5, text: "So soft and milky! Perfect for puja occasions." },
      { author: "Radha M.", rating: 4, text: "Fresh and not overly sweet. Just the way I like it." }
    ]
  },

  {
    id: 10,
    name: "Horlicks Kalakand",
    category: "Kalakand",
    image: "/honey_kalakand.jpg",
    ingredients: ["Fresh Paneer", "Milk", "Horlicks Powder", "Sugar", "Ghee", "Cardamom"],
    tradition: "A modern Indian innovation, Horlicks Kalakand blends the nostalgia of India's beloved malted drink with traditional mithai-making. This fusion sweet represents how Indian sweet-makers continue to evolve while honoring their roots — a hallmark of our culinary creativity.",
    reviews: [
      { author: "Swathi R.", rating: 5, text: "What a creative twist! My kids absolutely love this one." },
      { author: "Ramu G.", rating: 4, text: "The malty flavor with traditional kalakand — brilliant combination!" }
    ]
  },

  {
    id: 11,
    name: "Honey Kalakand",
    category: "Kalakand",
    image: "/horlicks_kalakand.jpg",
    ingredients: ["Fresh Paneer", "Milk", "Honey", "Cardamom", "Almonds"],
    tradition: "In Ayurveda, honey is called 'Madhu' and is revered for its healing properties. When combined with fresh paneer in Kalakand, it creates a sweet that is not just delicious but also nourishing — embodying the Indian philosophy that food should be both pleasure and medicine.",
    reviews: [
      { author: "Bhavani T.", rating: 5, text: "Natural honey sweetness makes this so special." },
      { author: "Arjun D.", rating: 4, text: "A healthier take on traditional kalakand. Wonderful!" }
    ]
  },

  {
    id: 12,
    name: "Chocolate Kalakand",
    category: "Kalakand",
    image: "/chocolate_kalakand.jpg",
    ingredients: ["Fresh Paneer", "Milk", "Sugar", "Butterscotch", "Cardamom", "Mixed Nuts"],
    tradition: "Magic Kalakand is a signature innovation that showcases the creative spirit of Indian halwais. Every sweet shop adds its own 'magic' — a secret combination of flavors that makes their version unique. This tradition of secret recipes has been passed down through generations.",
    reviews: [
      { author: "Sita R.", rating: 5, text: "The butterscotch twist is pure magic! True to its name." },
      { author: "Gopi K.", rating: 5, text: "There's something different about this one — and I love it!" }
    ]
  },

  {
    id: 141,
    name: "Jug Kalakand",
    category: "Kalakand",
    image: "/jug_kalakand.jpg",
    ingredients: ["Paneer", "Thickened Milk", "Sugar Syrup", "Pistachios", "Almonds", "Cardamom"],
    tradition: "Jug Kalakand gets its name from the traditional jug-like clay pots or moulds used to slow-set the hot, fresh milk cake. Setting it in this manner keeps it moist and gives it a crumbly, granular texture that dissolves in the mouth. It is a cherished delicacy of traditional sweet halls.",
    reviews: [
      { author: "Venu M.", rating: 5, text: "Extra moist and crumbly! Love the texture." },
      { author: "Bhagya S.", rating: 5, text: "Rich milk flavor. Perfect sweet balance and very fresh!" }
    ]
  },

  // ═══════════════════════════════════════════
  // KOVA SWEETS
  // ═══════════════════════════════════════════

  {
    id: 13,
    name: "Kova Items",
    category: "Kova Sweets",
    image: "/kova_items.jpg",
    ingredients: ["Thickened Milk (Kova)", "Sugar", "Ghee", "Cardamom", "Saffron", "Nuts"],
    tradition: "Kova (also called Mawa or Khoya) is the soul of South Indian sweet-making. Made by slowly reducing full-cream milk for hours, this patient process transforms simple milk into a rich, fudge-like base. Andhra Pradesh's kova sweets are legendary across India.",
    reviews: [
      { author: "Lakshmi N.", rating: 5, text: "Pure kova flavor in every bite. Outstanding quality!" },
      { author: "Prasad M.", rating: 5, text: "The best kova sweets in Guntur. Nothing comes close!" }
    ]
  },

  {
    id: 14,
    name: "Loose Kova",
    category: "Kova Sweets",
    image: "/loose_kova.jpg",
    ingredients: ["Full Cream Milk", "Sugar", "Cardamom", "Ghee"],
    tradition: "Loose Kova is the purest expression of milk reduction — a craft that takes hours of patient stirring over a slow flame. In Telugu homes, buying loose kova to make sweets at home is a cherished ritual during festivals like Sankranti and Ugadi.",
    reviews: [
      { author: "Kamala D.", rating: 5, text: "Fresh and aromatic. I use it to make sweets at home for festivals." },
      { author: "Suresh R.", rating: 4, text: "Rich and creamy. You can tell it's freshly made." }
    ]
  },

  {
    id: 15,
    name: "Kova Cut Jamun",
    category: "Kova Sweets",
    image: "/kova_cut_jamun.jpg",
    ingredients: ["Kova (Thickened Milk)", "Sugar Syrup", "Ghee", "Cardamom", "Rose Water", "Saffron"],
    tradition: "Cut Jamun is a South Indian twist on the classic Bengali Gulab Jamun. Stuffed with rich kova filling and soaked in fragrant sugar syrup, this sweet bridges the culinary traditions of Bengal and Andhra, symbolizing India's sweet cultural exchanges.",
    reviews: [
      { author: "Bhanu P.", rating: 5, text: "The kova filling inside makes it so much better than regular jamun!" },
      { author: "Sowmya K.", rating: 5, text: "Absolutely divine. Perfect balance of sweetness!" }
    ]
  },

  {
    id: 16,
    name: "Kova Jaangiri",
    category: "Kova Sweets",
    image: "/kova_jangiri.jpg",
    ingredients: ["Urad Dal Batter", "Kova", "Sugar Syrup", "Saffron", "Cardamom", "Ghee"],
    tradition: "Jaangiri (or Imarti) has roots dating back to the Mughal era. The addition of kova filling to this traditional sweet is a South Indian innovation that adds richness and depth. The intricate flower-like pattern symbolizes beauty in Indian art traditions.",
    reviews: [
      { author: "Rani M.", rating: 5, text: "The kova-filled version is amazing. So much richer than regular jaangiri!" },
      { author: "Venkat L.", rating: 4, text: "Beautiful to look at and heavenly to taste!" }
    ]
  },

  {
    id: 17,
    name: "Kova Bobbatlu",
    category: "Kova Sweets",
    image: "/kova_bobbatlu.jpg",
    ingredients: ["Maida Flour", "Kova", "Sugar", "Ghee", "Cardamom", "Nutmeg"],
    tradition: "Bobbatlu (also known as Puran Poli) is a sacred sweet in Telugu culture, prepared during every major festival — Ugadi, Sankranti, and weddings. The kova-filled version elevates this humble flatbread into a royal delicacy, honoring both tradition and innovation.",
    reviews: [
      { author: "Sarada G.", rating: 5, text: "Tastes exactly like my grandmother used to make! Pure nostalgia." },
      { author: "Nagesh T.", rating: 5, text: "The kova filling is so rich. A festival must-have!" }
    ]
  },

  {
    id: 18,
    name: "Kova Kajikai",
    category: "Kova Sweets",
    image: "/kova_kajikai.jpg",
    ingredients: ["Maida Flour", "Kova", "Sugar", "Ghee", "Cardamom", "Coconut"],
    tradition: "Kajikai are crescent-shaped sweet dumplings that resemble the half-moon, symbolizing Lord Ganesha's modak. Filled with rich kova, these are traditional offerings during Vinayaka Chavithi and hold deep spiritual significance in Telugu households.",
    reviews: [
      { author: "Padmaja S.", rating: 5, text: "The crescent shape is so pretty and the kova filling is heavenly!" },
      { author: "Ravi N.", rating: 4, text: "Crispy outside, creamy inside. Perfect sweet!" }
    ]
  },

  {
    id: 137,
    name: "Basundi",
    category: "Kova Sweets",
    image: "/basundi.jpg",
    ingredients: ["Full Cream Milk", "Sugar", "Saffron", "Cardamom", "Pistachios", "Almonds", "Chironji Seeds"],
    tradition: "Basundi is a traditional Western and Southern Indian dessert made by reducing milk over a low flame until it reaches a thick, creamy consistency. Prepared during festivals like Gudi Padwa and Bhai Dooj, it represents patience and care, as the milk is stirred continuously for hours to achieve its rich, layered texture.",
    reviews: [
      { author: "Meenakshi S.", rating: 5, text: "Perfect creamy consistency! Rich in saffron flavor and loaded with nuts." },
      { author: "Ramesh P.", rating: 5, text: "Reminds me of traditional home cooking. Absolutely perfect!" }
    ]
  },

  {
    id: 138,
    name: "Angoor Basundi",
    category: "Kova Sweets",
    image: "/angoor_basundi.jpg",
    ingredients: ["Small Chhena Balls (Angoori)", "Full Cream Milk (Rabri)", "Saffron", "Cardamom", "Pistachios", "Almonds", "Sugar"],
    tradition: "Angoor Basundi is an elegant variant of Basundi containing 'Angoori' (grape-sized) chhena balls. The small, spongy cottage cheese balls soak up the rich, cardamom-scented rabri, creating a dessert that is both creamy and wonderfully texture-rich. A staple at premium weddings.",
    reviews: [
      { author: "Kavitha R.", rating: 5, text: "The tiny chhena balls are so cute and juicy. The basundi is amazing!" },
      { author: "Sanjay J.", rating: 5, text: "A premium wedding dessert at home. My family's favorite!" }
    ]
  },

  // ═══════════════════════════════════════════
  // PEDA & BURFI
  // ═══════════════════════════════════════════

  {
    id: 19,
    name: "White Doodh Peda",
    category: "Peda & Burfi",
    image: "/white_doodh_peda.jpg",
    ingredients: ["Full Cream Milk", "Sugar", "Cardamom", "Ghee", "Pistachios"],
    tradition: "Peda is synonymous with the holy city of Mathura, Lord Krishna's birthplace. White Doodh Peda, made from pure reduced milk, is the traditional prasadam at Krishna temples. Offering peda is considered extremely auspicious and is a core part of Janmashtami celebrations.",
    reviews: [
      { author: "Vijayalakshmi B.", rating: 5, text: "Pure milk taste! So soft and melt-in-mouth." },
      { author: "Krishna R.", rating: 5, text: "Reminds me of Mathura peda. Truly divine!" }
    ]
  },

  {
    id: 20,
    name: "SP Doodh Peda",
    category: "Peda & Burfi",
    image: "/sp_doodh_peda.jpg",
    ingredients: ["Milk", "Sugar", "Ghee", "Saffron", "Pistachios", "Cardamom"],
    tradition: "Special Doodh Peda is enriched with saffron and pistachios, making it a premium offering. In Indian tradition, saffron (kesar) represents royalty and is added to sweets served to honored guests and during special pujas.",
    reviews: [
      { author: "Anuradha V.", rating: 5, text: "The saffron flavor is just perfect. A special treat!" },
      { author: "Manoj K.", rating: 4, text: "Rich and creamy. Worth every rupee!" }
    ]
  },

  {
    id: 21,
    name: "Ice Cream Burfi",
    category: "Peda & Burfi",
    image: "/ice_cream_burfi.jpg",
    ingredients: ["Milk Powder", "Sugar", "Ghee", "Cream", "Vanilla", "Cardamom", "Mixed Nuts"],
    tradition: "Ice Cream Burfi is a modern innovation in Indian mithai — a layered sweet that mimics the creamy indulgence of ice cream in a shelf-stable form. It represents the new generation of Indian sweet-makers who honor tradition while embracing creative experimentation.",
    reviews: [
      { author: "Sneha T.", rating: 5, text: "Kids love this one! Tastes like frozen dessert in sweet form." },
      { author: "Rahul B.", rating: 4, text: "Creamy layers with a crunchy nut topping. Innovative and delicious!" }
    ]
  },

  // ═══════════════════════════════════════════
  // HALWA
  // ═══════════════════════════════════════════

  {
    id: 22,
    name: "Badam Halwa",
    category: "Halwa",
    image: "/badam_halwa.jpg",
    ingredients: ["Almonds", "Sugar", "Pure Ghee", "Saffron", "Cardamom", "Milk"],
    tradition: "Badam Halwa is a regal sweet from the Hyderabadi Nizami cuisine. Made with blanched almonds slow-cooked in ghee, this translucent, jewel-like dessert was served in the courts of the Nizams. It is considered the pinnacle of halwa-making artistry in South India.",
    reviews: [
      { author: "Fathima R.", rating: 5, text: "The ghee aroma is incredible. True Hyderabadi taste!" },
      { author: "Shyam P.", rating: 5, text: "Rich, aromatic, and perfectly cooked. A masterpiece!" }
    ]
  },

  {
    id: 23,
    name: "Black Halwa",
    category: "Halwa",
    image: "/black_halwa.jpg",
    ingredients: ["Wheat Flour", "Coconut Milk", "Jaggery", "Ghee", "Cardamom", "Cashews"],
    tradition: "Black Halwa (Karupatti Halwa) originated in Kerala and Tamil Nadu, made with jaggery that gives it its distinctive dark color. This ancient sweet is deeply connected to harvest festivals and is believed to generate warmth in the body during winter months.",
    reviews: [
      { author: "Meera S.", rating: 5, text: "The jaggery flavor is so authentic. Love the dark richness!" },
      { author: "Ganesh V.", rating: 4, text: "A unique sweet you won't find everywhere. Truly special!" }
    ]
  },

  {
    id: 24,
    name: "Dry Fruit Halwa",
    category: "Halwa",
    image: "/dry_fruit_halwa.jpg",
    ingredients: ["Mixed Dry Fruits", "Ghee", "Sugar", "Saffron", "Cardamom", "Rose Water"],
    tradition: "Dry Fruit Halwa represents the zenith of Indian mithai luxury. Loaded with almonds, cashews, pistachios, and saffron, this sweet was historically a symbol of affluence. It is traditionally prepared for Eid celebrations and Diwali gift boxes.",
    reviews: [
      { author: "Saleem A.", rating: 5, text: "Every bite is packed with nuts! Premium quality." },
      { author: "Jaya L.", rating: 5, text: "Perfect for gifting. Rich and absolutely delicious!" }
    ]
  },

  {
    id: 25,
    name: "Bombay Halwa",
    category: "Halwa",
    image: "/bombay_halwa.jpg",
    ingredients: ["Cornflour", "Sugar", "Ghee", "Cashews", "Cardamom", "Food Color"],
    tradition: "Bombay Halwa (also called Karachi Halwa) is a translucent, jewel-toned sweet that arrived in India via the Sindhi and Gujarati trading communities. Its glossy, gem-like appearance makes it a favorite during Diwali when homes are decorated with light and color.",
    reviews: [
      { author: "Pooja M.", rating: 5, text: "So colorful and tasty! My favorite halwa variety." },
      { author: "Dinesh K.", rating: 4, text: "The translucent texture is amazing. Unique and delicious!" }
    ]
  },

  {
    id: 26,
    name: "Carrot Halwa",
    category: "Halwa",
    image: "/carrot_halwa.jpg",
    ingredients: ["Fresh Carrots", "Full Cream Milk", "Sugar", "Pure Ghee", "Cashews", "Raisins", "Cardamom"],
    tradition: "Gajar Ka Halwa is the quintessential winter sweet of North India, made when red carrots are in season. In Punjabi and UP households, a steaming bowl of carrot halwa on a cold winter evening is a cherished family tradition, especially during Lohri and Makar Sankranti.",
    reviews: [
      { author: "Rekha B.", rating: 5, text: "Loaded with ghee and nuts! Authentic gajar ka halwa." },
      { author: "Amit S.", rating: 5, text: "The carrot-to-milk ratio is perfect. Rich and satisfying!" }
    ]
  },

  // ═══════════════════════════════════════════
  // CHIKKI
  // ═══════════════════════════════════════════

  {
    id: 27,
    name: "Boondi Chekka",
    category: "Chikki",
    image: "/boondi_chekka.jpg",
    ingredients: ["Besan (Gram Flour) Boondi", "Jaggery", "Ghee", "Cardamom", "Dry Ginger"],
    tradition: "Chekka (Chikki) is a traditional Indian brittle that dates back centuries. Boondi Chekka combines the crunch of tiny gram flour droplets with melted jaggery — a combination that is both a snack and an energy booster. It's a staple during Sankranti celebrations in Andhra Pradesh.",
    reviews: [
      { author: "Srinivas R.", rating: 5, text: "Perfect crunch! The jaggery is just right." },
      { author: "Manga D.", rating: 4, text: "A classic Sankranti treat. Love the boondi texture!" }
    ]
  },

  {
    id: 28,
    name: "Palli Chekka",
    category: "Chikki",
    image: "/palli_chekka.jpg",
    ingredients: ["Peanuts", "Jaggery", "Ghee", "Cardamom"],
    tradition: "Palli Chekka (Peanut Chikki) is India's most popular brittle. In Maharashtra, it's called 'Chikki' and is the pride of Lonavala. The combination of roasted peanuts and jaggery provides instant energy, making it a favorite with farmers and workers across rural India.",
    reviews: [
      { author: "Satish M.", rating: 5, text: "Crunchy peanuts with perfect jaggery binding. A classic!" },
      { author: "Latha K.", rating: 5, text: "My kids snack on this daily. Healthy and tasty!" }
    ]
  },

  {
    id: 29,
    name: "Nuvvulu Chikki",
    category: "Chikki",
    image: "/nuvvulu_chikki.jpg",
    ingredients: ["Sesame Seeds (Nuvvulu)", "Jaggery", "Ghee"],
    tradition: "Nuvvulu (sesame) Chikki is an essential part of Sankranti celebrations in Telugu culture. Sharing sesame and jaggery sweets with the greeting 'Ellu Bella Thindu, Ollu Mathaadu' (eat sesame-jaggery and speak sweet words) is a centuries-old tradition promoting harmony.",
    reviews: [
      { author: "Vani P.", rating: 5, text: "The sesame aroma is wonderful. Perfect Sankranti sweet!" },
      { author: "Raju V.", rating: 4, text: "Crunchy and not too sweet. Traditional taste!" }
    ]
  },

  {
    id: 30,
    name: "Dry Fruits Chikki",
    category: "Chikki",
    image: "/dry_fruits_chikki.jpg",
    ingredients: ["Almonds", "Cashews", "Pistachios", "Walnuts", "Jaggery", "Ghee"],
    tradition: "The premium version of traditional chikki, loaded with dry fruits, represents the evolution of Indian snacking. Once a simple farmer's energy bar, chikki has been elevated to a gourmet treat that makes a perfect healthy gift during festivals.",
    reviews: [
      { author: "Nandini R.", rating: 5, text: "So many nuts in every piece! Worth the premium." },
      { author: "Vikram S.", rating: 5, text: "The best chikki I've ever had. Loaded with dry fruits!" }
    ]
  },

  // ═══════════════════════════════════════════
  // LADDU
  // ═══════════════════════════════════════════

  {
    id: 31,
    name: "Laddu",
    category: "Laddu",
    image: "/laddu.jpg",
    ingredients: ["Besan (Gram Flour)", "Sugar", "Pure Ghee", "Cardamom", "Cashews", "Raisins"],
    tradition: "Laddu is the most sacred sweet in Indian tradition. From Tirupati Laddu to Ganesh Chaturthi offerings, no celebration is complete without these golden spheres. The round shape symbolizes completeness and the cycle of life, making it auspicious for every occasion.",
    reviews: [
      { author: "Satyam B.", rating: 5, text: "Ghee-rich and perfectly round. Temple-quality laddu!" },
      { author: "Uma D.", rating: 5, text: "The aroma fills the room. Pure ghee perfection!" }
    ]
  },

  {
    id: 32,
    name: "Motichoor Laddu",
    category: "Laddu",
    image: "/motichoor_laddu.jpg",
    ingredients: ["Fine Besan Boondi", "Sugar Syrup", "Ghee", "Saffron", "Cardamom", "Pistachios", "Rose Water"],
    tradition: "Motichoor Laddu — meaning 'crushed pearls' — is the royalty of all laddus. These delicate spheres made from tiny, melt-in-mouth boondi are the traditional wedding sweet across North India. No Indian wedding is considered complete without distributing Motichoor Laddus.",
    reviews: [
      { author: "Ashok G.", rating: 5, text: "Melts in your mouth! The finest laddu in town." },
      { author: "Savitha M.", rating: 5, text: "We ordered 500 pieces for our daughter's wedding. Everyone loved them!" }
    ]
  },

  {
    id: 33,
    name: "Atisaggulu Laddu",
    category: "Laddu",
    image: "/atisaggulu_laddu.jpg",
    ingredients: ["Rice Flour (Atisaggulu)", "Jaggery", "Ghee", "Cardamom", "Sesame Seeds"],
    tradition: "Atisaggulu Laddu is a cherished Telugu traditional sweet, prepared with popped rice flour and jaggery. It's deeply connected to rural Andhra festivals and is often the first sweet taught to young brides in Telugu households as part of their culinary initiation.",
    reviews: [
      { author: "Lakshmi T.", rating: 5, text: "Pure Telugu taste! My amma used to make these." },
      { author: "Narsimha R.", rating: 4, text: "The jaggery flavor is authentic. A rare traditional treat!" }
    ]
  },

  {
    id: 34,
    name: "Sada Laddu",
    category: "Laddu",
    image: "/sadu_laddu.jpg",
    ingredients: ["Bengal Gram Flour", "Sugar", "Ghee", "Cardamom", "Cashews"],
    tradition: "Sada Laddu (also called Sanna Boorelu in some regions) is a traditional sweet that showcases the simplicity of Indian dessert-making. Using minimal ingredients but maximum love, these laddus embody the philosophy that the best sweets don't need elaborate preparation.",
    reviews: [
      { author: "Durga P.", rating: 5, text: "Simple yet so flavorful. True traditional taste!" },
      { author: "Chandra S.", rating: 4, text: "My go-to laddu. Never disappoints!" }
    ]
  },

  {
    id: 35,
    name: "Nuvvulu Laddu",
    category: "Laddu",
    image: "/nuvvulu_laddu.jpg",
    ingredients: ["White Sesame Seeds", "Jaggery", "Ghee", "Cardamom", "Dry Ginger Powder"],
    tradition: "Nuvvulu (Sesame) Laddu is an essential Sankranti sweet in Andhra Pradesh and Telangana. Sesame seeds are believed to absorb negative energy, and eating them during the harvest festival is considered purifying. These laddus are shared with neighbors as a gesture of community bonding.",
    reviews: [
      { author: "Saraswathi N.", rating: 5, text: "Perfect for Sankranti! The sesame is perfectly roasted." },
      { author: "Ravi T.", rating: 5, text: "Healthy and delicious. We buy these year-round!" }
    ]
  },

  {
    id: 36,
    name: "Dry Fruit Laddu",
    category: "Laddu",
    image: "/dry_fruit_laddu.jpg",
    ingredients: ["Almonds", "Cashews", "Pistachios", "Dates", "Ghee", "Cardamom", "Saffron"],
    tradition: "Dry Fruit Laddu is the premium offering in any sweet box. Packed with nutrition from various nuts and dried fruits, these laddus are often given to new mothers in Indian tradition as part of the 'gond ka laddu' custom, providing essential nutrients for postnatal recovery.",
    reviews: [
      { author: "Annapurna K.", rating: 5, text: "Loaded with premium dry fruits. Every bite is a delight!" },
      { author: "Murthy V.", rating: 5, text: "The best gift for health-conscious people. Love it!" }
    ]
  },

  {
    id: 37,
    name: "Ghee Annamayya Laddu",
    category: "Laddu",
    image: "/ghee_annamayya_laddu.jpg",
    ingredients: ["Besan", "Pure Cow Ghee", "Sugar", "Cardamom", "Cashews", "Raisins"],
    tradition: "Named after the great poet-saint Annamacharya of Tirupati, this laddu follows the traditional recipe used in Tirumala temple. Made with generous amounts of pure cow ghee, it carries the divine blessing associated with Lord Venkateswara's prasadam tradition.",
    reviews: [
      { author: "Balaji S.", rating: 5, text: "Tastes like Tirupati prasadam! The ghee quality is unmatched." },
      { author: "Padma L.", rating: 5, text: "So much ghee! Reminds me of temple laddus. Truly blessed taste." }
    ]
  },

  {
    id: 38,
    name: "Maramarala Undalu",
    category: "Laddu",
    image: "/maramarala_undalu.jpg",
    ingredients: ["Puffed Rice (Maramaralu)", "Jaggery", "Ghee", "Peanuts", "Cardamom"],
    tradition: "Maramarala Undalu (puffed rice balls) are a quintessential Andhra snack with deep rural roots. Made during festivals and family gatherings, these light, crunchy laddus represent the agricultural heritage of the Godavari and Krishna delta regions.",
    reviews: [
      { author: "Subbamma G.", rating: 5, text: "Crunchy and sweet! Perfect old-school snack." },
      { author: "Raju M.", rating: 4, text: "Takes me back to my village. Authentic taste!" }
    ]
  },

  {
    id: 39,
    name: "Sunnundalu",
    category: "Laddu",
    image: "/sunnundalu.jpg",
    ingredients: ["Urad Dal", "Pure Ghee", "Powdered Sugar", "Cardamom", "Dry Ginger"],
    tradition: "Sunnundalu (Urad Dal Laddu) is the signature sweet of Andhra Pradesh, made with roasted black gram and loads of ghee. This protein-rich sweet is traditionally prepared for pregnant women and new mothers. No Telugu function is complete without Sunnundalu on the menu.",
    reviews: [
      { author: "Lakshmi G.", rating: 5, text: "The ghee just drips! Authentic Andhra sunnundalu at its best." },
      { author: "Srikanth R.", rating: 5, text: "No one makes sunnundalu like Murali Sweets. The texture is perfect!" }
    ]
  },

  // ═══════════════════════════════════════════
  // MYSURPAK
  // ═══════════════════════════════════════════

  {
    id: 40,
    name: "Honey Mysurpak",
    category: "Mysurpak",
    image: "/honey_mysurpak.jpg",
    ingredients: ["Besan (Gram Flour)", "Honey", "Pure Ghee", "Cardamom", "Cashews"],
    tradition: "Mysore Pak was invented in the royal kitchen of the Mysore Palace by the legendary cook Kakasura Madappa. The honey variant adds natural sweetness, creating a healthier version of this royal sweet that was originally created for Maharaja Krishna Raja Wadiyar IV.",
    reviews: [
      { author: "Aruna S.", rating: 5, text: "The honey makes it so special! Rich and not overly sweet." },
      { author: "Prasanna K.", rating: 5, text: "Melts on the tongue! The ghee quality is evident in every bite." }
    ]
  },

  {
    id: 41,
    name: "Ghee Mysurpak",
    category: "Mysurpak",
    image: "/ghee_mysurpak.jpg",
    ingredients: ["Besan (Gram Flour)", "Sugar", "Pure Ghee (generous quantity)", "Cardamom"],
    tradition: "Ghee Mysurpak is the original, authentic version where ghee is the star — used in quantities that would astonish modern bakers. A perfect Mysurpak should literally dissolve the moment it touches the tongue, leaving behind only the rich aroma of pure ghee.",
    reviews: [
      { author: "Narayana R.", rating: 5, text: "The ghee literally drips from this! Absolute perfection." },
      { author: "Shanthi V.", rating: 5, text: "One bite and you'll forget all other sweets exist. Simply the best!" }
    ]
  },

  {
    id: 42,
    name: "Ghee Mysurpak Pieces",
    category: "Mysurpak",
    image: "/ghee_mysurpak_pieces.jpg",
    ingredients: ["Besan", "Sugar", "Pure Ghee", "Cardamom", "Cashew Pieces"],
    tradition: "Cut into convenient pieces for sharing and gifting, Ghee Mysurpak Pieces are the preferred choice for festival gift boxes. In South Indian tradition, sharing ghee-rich sweets is considered sharing prosperity itself.",
    reviews: [
      { author: "Madhavi K.", rating: 5, text: "Perfect portions for gifting. Everyone loves these pieces!" },
      { author: "Sai R.", rating: 4, text: "Convenient size with the same great taste. Good for sharing!" }
    ]
  },

  {
    id: 43,
    name: "Ghee Plate Mysurpak",
    category: "Mysurpak",
    image: "/ghee_plate_mysurpak.jpg",
    ingredients: ["Besan", "Sugar", "Abundant Pure Ghee", "Cardamom"],
    tradition: "Plate Mysurpak refers to the traditional presentation — a whole tray of uncut Mysurpak, served family-style. In South Indian homes, bringing a full plate of Mysurpak to a celebration is considered the highest form of sweet generosity.",
    reviews: [
      { author: "Govind P.", rating: 5, text: "A whole plate of pure ghee Mysurpak — what a treat!" },
      { author: "Yamini D.", rating: 5, text: "We always order the plate size for our family functions." }
    ]
  },

  {
    id: 44,
    name: "Dalda Mysurpak",
    category: "Mysurpak",
    image: "/dalda_mysurpak.jpg",
    ingredients: ["Besan", "Sugar", "Vegetable Oil/Dalda", "Cardamom"],
    tradition: "Dalda Mysurpak offers the beloved taste of Mysore Pak at an accessible price point. While purists prefer the ghee version, this variant has its own loyal following, especially for everyday enjoyment and large-quantity orders for community events.",
    reviews: [
      { author: "Suresh K.", rating: 4, text: "Great value for the price. Good everyday sweet!" },
      { author: "Manga L.", rating: 4, text: "Nice taste and affordable. Perfect for daily treats." }
    ]
  },

  // ═══════════════════════════════════════════
  // ARISELU
  // ═══════════════════════════════════════════

  {
    id: 45,
    name: "Ghee Plain Ariselu",
    category: "Ariselu",
    image: "/ghee_plain_ariselu.jpg",
    ingredients: ["Rice Flour", "Jaggery", "Pure Ghee", "Sesame Seeds", "Cardamom"],
    tradition: "Ariselu is THE sweet of Sankranti in Telugu culture — no Pongal celebration is complete without these golden, crispy rice-jaggery discs. Made with ghee, they represent the agricultural harvest and are offered to the Sun God during the festival of gratitude.",
    reviews: [
      { author: "Lakshmi K.", rating: 5, text: "Perfect Sankranti sweet! Crispy outside, chewy inside." },
      { author: "Ramana G.", rating: 5, text: "The ghee makes all the difference. Authentic festival taste!" }
    ]
  },

  {
    id: 46,
    name: "Ghee Nuvvulu Ariselu",
    category: "Ariselu",
    image: "/ghee_nuvvulu_ariselu.jpg",
    ingredients: ["Rice Flour", "Jaggery", "Pure Ghee", "White Sesame Seeds (Nuvvulu)", "Cardamom"],
    tradition: "The addition of sesame seeds (nuvvulu) to ariselu creates a more nutritious and flavorful version. Sesame and jaggery together are considered sacred during Sankranti — they symbolize 'sticking together' like the jaggery, promoting unity in relationships.",
    reviews: [
      { author: "Sarada V.", rating: 5, text: "The sesame coating gives it such a nice crunch!" },
      { author: "Praveen T.", rating: 5, text: "Best ghee nuvvulu ariselu in Guntur. Period!" }
    ]
  },

  {
    id: 47,
    name: "Oil Plain Ariselu",
    category: "Ariselu",
    image: "/oil_plain_ariselu.jpg",
    ingredients: ["Rice Flour", "Jaggery", "Sesame Oil", "Cardamom"],
    tradition: "Oil Ariselu is the traditional village-style version, deep-fried in sesame oil which adds its own distinctive nutty flavor. Many Telugu families actually prefer this over the ghee version, as it represents the rustic, uncompromised taste of rural Andhra cooking.",
    reviews: [
      { author: "Venu M.", rating: 4, text: "The sesame oil flavor is wonderful. Very traditional!" },
      { author: "Bharathi R.", rating: 4, text: "Reminds me of village festivals. Authentic taste!" }
    ]
  },

  {
    id: 48,
    name: "Oil Nuvvulu Ariselu",
    category: "Ariselu",
    image: "/oil_nuvvulu_ariselu.jpg",
    ingredients: ["Rice Flour", "Jaggery", "Sesame Oil", "White Sesame Seeds", "Cardamom"],
    tradition: "Oil Nuvvulu Ariselu combines two forms of sesame — oil for frying and seeds for coating — creating a double-sesame delight. This version has the most authentic rustic flavor and is the preferred choice in many temple kitchens during Sankranti.",
    reviews: [
      { author: "Kamesh B.", rating: 5, text: "Double sesame goodness! The most traditional version." },
      { author: "Lalitha G.", rating: 4, text: "Perfect texture and not too sweet. Just right!" }
    ]
  },

  // ═══════════════════════════════════════════
  // MALPURI
  // ═══════════════════════════════════════════

  {
    id: 49,
    name: "Oil Malpuri",
    category: "Malpuri",
    image: "/oil_malpuri.jpg",
    ingredients: ["Maida Flour", "Milk", "Sugar Syrup", "Oil", "Fennel Seeds", "Cardamom"],
    tradition: "Malpua (Malpuri) is an ancient Indian pancake-like sweet mentioned in early Sanskrit texts. It is particularly associated with Holi and Chhath Puja celebrations. In Odisha and Bihar, offering malpua to deities during festivals is a centuries-old tradition.",
    reviews: [
      { author: "Padma T.", rating: 4, text: "Crispy and soaked in sweet syrup. Festival perfection!" },
      { author: "Kiran V.", rating: 4, text: "Love the fennel flavor. Very traditional taste!" }
    ]
  },

  {
    id: 50,
    name: "Ghee Malpuri",
    category: "Malpuri",
    image: "/ghee_malpuri.jpg",
    ingredients: ["Maida Flour", "Milk", "Sugar Syrup", "Pure Ghee", "Fennel Seeds", "Cardamom", "Saffron"],
    tradition: "Ghee Malpuri elevates the traditional malpua with the richness of pure ghee. In Mathura and Vrindavan, ghee malpua is offered to Lord Krishna during Janmashtami, and it is believed that Lord Krishna himself was particularly fond of this sweet.",
    reviews: [
      { author: "Radha S.", rating: 5, text: "The ghee makes it so much richer! Incredible taste." },
      { author: "Gopal K.", rating: 5, text: "Worth every calorie! The ghee version is far superior." }
    ]
  },

  // ═══════════════════════════════════════════
  // BENGALI SWEETS
  // ═══════════════════════════════════════════

  {
    id: 51,
    name: "Kala Jamun",
    category: "Bengali Sweets",
    image: "/kala_jamun.jpg",
    ingredients: ["Khoya", "Paneer", "Maida", "Sugar Syrup", "Ghee", "Cardamom", "Rose Water"],
    tradition: "Kala Jamun is the darker, richer cousin of Gulab Jamun — cooked longer in ghee until they develop a deep brown color and caramelized flavor. The name 'Kala' (black) comes from this extended cooking that gives it a more intense, toffee-like taste.",
    reviews: [
      { author: "Sneha R.", rating: 5, text: "The caramelized flavor is so unique! Better than regular gulab jamun." },
      { author: "Arvind M.", rating: 5, text: "Deep, dark, and incredibly rich. A true indulgence!" }
    ]
  },

  {
    id: 52,
    name: "Small Rasagulla",
    category: "Bengali Sweets",
    image: "/small_rasagulla.jpg",
    ingredients: ["Fresh Chhena (Cottage Cheese)", "Sugar Syrup", "Rose Water", "Cardamom"],
    tradition: "Rasgulla is the pride of Bengal, invented by Nobin Chandra Das in 1868 in Kolkata. These spongy white balls of chhena dipped in light sugar syrup are the quintessential Bengali sweet. It is also the official sweet of Odisha, where it is offered to Lord Jagannath in Puri.",
    reviews: [
      { author: "Bina D.", rating: 5, text: "So soft and spongy! Perfect rasagulla texture." },
      { author: "Mahesh P.", rating: 4, text: "Light and refreshing. Not overly sweet. Just right!" }
    ]
  },

  {
    id: 53,
    name: "Small Gulab Jamun",
    category: "Bengali Sweets",
    image: "/small_gulab_jamun.jpg",
    ingredients: ["Khoya", "Milk Powder", "Maida", "Sugar Syrup", "Ghee", "Cardamom", "Rose Water", "Saffron"],
    tradition: "Gulab Jamun — meaning 'rose-scented berry' — arrived in India with the Mughal emperors. Made from khoya (reduced milk) and soaked in rose-scented syrup, these golden orbs have become India's most universally loved dessert, served at every celebration from weddings to birthday parties.",
    reviews: [
      { author: "Fatima N.", rating: 5, text: "Melt-in-mouth perfection! The rose syrup is heavenly." },
      { author: "Ajay K.", rating: 5, text: "The perfect gulab jamun — soft, juicy, and not too sweet!" }
    ]
  },

  {
    id: 54,
    name: "Big Rasagulla",
    category: "Bengali Sweets",
    image: "/big_rasagulla.jpg",
    ingredients: ["Fresh Chhena", "Sugar Syrup", "Rose Water", "Cardamom", "Kewra Water"],
    tradition: "Big Rasgullas are the showpiece sweet in Bengali celebrations. Their larger size allows them to absorb more syrup, creating an even juicier, more indulgent experience. In Durga Puja pandals across Bengal, giant rasgullas are offered as bhog (divine food offering).",
    reviews: [
      { author: "Sulochana B.", rating: 5, text: "Jumbo size with even better flavor! So juicy." },
      { author: "Tapan R.", rating: 5, text: "One big rasgulla is a meal in itself! Love the size." }
    ]
  },

  {
    id: 55,
    name: "Big Gulab Jamun",
    category: "Bengali Sweets",
    image: "/big_gulab_jamun.jpg",
    ingredients: ["Khoya", "Milk Powder", "Maida", "Sugar Syrup", "Ghee", "Cardamom", "Rose Water", "Saffron"],
    tradition: "The generously-sized Gulab Jamun is the grand finale of any Indian feast. In North Indian wedding traditions, the size of the gulab jamun reflects the generosity of the host family. Larger portions are a sign of lavish hospitality and warm welcome.",
    reviews: [
      { author: "Rani K.", rating: 5, text: "Huge and syrupy! The most satisfying dessert ever." },
      { author: "Kishore L.", rating: 5, text: "One piece is enough to end the meal on a perfect note!" }
    ]
  },

  {
    id: 56,
    name: "White Bengali",
    category: "Bengali Sweets",
    image: "/white_bengali.jpg",
    ingredients: ["Chhena", "Sugar", "Milk", "Cardamom", "Pistachios"],
    tradition: "White Bengali sweets, made from fresh chhena (paneer), represent the artistic tradition of Bengal's sweet-making. The white color symbolizes purity and these are traditionally served during Saraswati Puja and other religious occasions.",
    reviews: [
      { author: "Swapna M.", rating: 5, text: "Delicate and milky. Beautiful presentation too!" },
      { author: "Bhaskar V.", rating: 4, text: "Light and elegant. Perfect after a heavy meal." }
    ]
  },

  {
    id: 57,
    name: "Agrapan",
    category: "Bengali Sweets",
    image: "/agrapan.jpg",
    ingredients: ["Chhena", "Sugar Syrup", "Saffron", "Cardamom", "Pistachios"],
    tradition: "Agrapan (from Agra) is a fusion of North Indian and Bengali sweet traditions. It combines the rich flavors of the Mughal-influenced Agra sweet-making with Bengali chhena techniques, creating a sweet that bridges two great Indian culinary traditions.",
    reviews: [
      { author: "Nikhil S.", rating: 4, text: "A unique sweet with a wonderful blend of flavors!" },
      { author: "Deepa R.", rating: 5, text: "Something different from the usual Bengali sweets. Love it!" }
    ]
  },

  {
    id: 58,
    name: "Peta Puri",
    category: "Bengali Sweets",
    image: "/peta_puri.jpg",
    ingredients: ["Maida", "Chhena", "Sugar Syrup", "Ghee", "Cardamom"],
    tradition: "Peta Puri is a layered sweet that combines crispy outer shells with a soft, sweet filling. This sweet is popular during Dussehra celebrations and represents the layered richness of Indian culinary craftsmanship.",
    reviews: [
      { author: "Lavanya K.", rating: 4, text: "Crispy and creamy layers! Unique and delicious." },
      { author: "Satish B.", rating: 4, text: "An interesting texture combination. Very enjoyable!" }
    ]
  },

  {
    id: 59,
    name: "Bengali Sandwich",
    category: "Bengali Sweets",
    image: "/bengali_sandwich.jpg",
    ingredients: ["Chhena", "Sugar", "Cream", "Pistachios", "Rose Water", "Cardamom"],
    tradition: "Bengali Sandwich sweet is an innovative layered dessert where different flavored chhena layers are pressed together, creating a visually stunning cross-section. This modern Bengali innovation has become a bestseller at sweet shops across India.",
    reviews: [
      { author: "Tanuja M.", rating: 5, text: "The layered look is so pretty and each layer tastes different!" },
      { author: "Rambabu K.", rating: 4, text: "Creative and tasty. A great conversation starter at parties!" }
    ]
  },

  {
    id: 135,
    name: "Rasmalai",
    category: "Bengali Sweets",
    image: "/rasmalai.jpg",
    ingredients: ["Chhena", "Milk (Rabri)", "Saffron", "Pistachios", "Almonds", "Sugar Syrup", "Cardamom"],
    tradition: "Rasmalai is a classic Bengali royal dessert, described by food historians as a 'rich cheesecake without a crust'. The soft, pillowy chhena discs are cooked in sugar syrup and then soaked in sweet, saffron-infused milk (rabri). In Bengali culture, serving Rasmalai is a gesture of high respect for esteemed guests.",
    reviews: [
      { author: "Sourav B.", rating: 5, text: "Incredibly soft and pillowy! The saffron milk is rich and delicious." },
      { author: "Radhika M.", rating: 5, text: "The best rasmalai in Guntur! Absolutely fresh and delicious." }
    ]
  },

  {
    id: 136,
    name: "Indrapuri",
    category: "Bengali Sweets",
    image: "/indrapuri.jpg",
    ingredients: ["Chhena", "Sugar Syrup", "Kova", "Pistachios", "Saffron", "Rose Water"],
    tradition: "Indrapuri is a grand Bengali sweet named after the mythological palace of Lord Indra, the king of gods. This royal sweet features a large, golden-hued rasgulla stuffed with a rich kova filling and decorated with saffron threads. It represents the height of luxury in traditional festive sweets.",
    reviews: [
      { author: "Sujatha K.", rating: 5, text: "Very rich and royal! The stuffing inside makes it extra special." },
      { author: "Pradeep T.", rating: 5, text: "A truly celestial sweet. Perfect for special family celebrations!" }
    ]
  },

  // ═══════════════════════════════════════════
  // JANGIRI
  // ═══════════════════════════════════════════

  {
    id: 60,
    name: "Jaangiri",
    category: "Jangiri",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/JalebiIndia.jpg",
    ingredients: ["Urad Dal Batter", "Sugar Syrup", "Saffron", "Cardamom", "Ghee"],
    tradition: "Jangiri (also called Imarti in North India) dates back to the Mughal era and was inspired by the ornate jali (lattice) patterns of Mughal architecture. The intricate flower-shaped design is piped by hand, making each piece a work of edible art.",
    reviews: [
      { author: "Suhasini T.", rating: 5, text: "The floral pattern is so beautiful! Tastes as good as it looks." },
      { author: "Raghu M.", rating: 5, text: "Crispy on the outside, soft inside. Perfectly soaked in syrup!" }
    ]
  },

  // ═══════════════════════════════════════════
  // BOBBATLU
  // ═══════════════════════════════════════════

  {
    id: 62,
    name: "Purnam Bobbatlu",
    category: "Bobbatlu",
    image: "/purnam_bobbatlu.jpg",
    ingredients: ["Maida Flour", "Chana Dal", "Jaggery", "Ghee", "Cardamom", "Nutmeg"],
    tradition: "Bobbatlu (Puran Poli / Holige) is the most sacred sweet in Telugu and Maharashtrian homes. It is the centerpiece of Ugadi (Telugu New Year) celebrations and is offered to God before being served to the family. The sweet chana dal filling wrapped in a thin roti represents the sweetness hidden within simplicity.",
    reviews: [
      { author: "Vijayamma N.", rating: 5, text: "Just like homemade! The chana dal filling is perfectly balanced." },
      { author: "Mahesh S.", rating: 5, text: "The best bobbatlu in Guntur. My Ugadi isn't complete without these!" }
    ]
  },

  // ═══════════════════════════════════════════
  // KAJA & KAJIKAI
  // ═══════════════════════════════════════════

  {
    id: 64,
    name: "Chitti Kaja",
    category: "Kaja & Kajikai",
    image: "/chitti_kaja.jpg",
    ingredients: ["Maida Flour", "Sugar Syrup", "Ghee", "Cardamom"],
    tradition: "Kaja is the iconic sweet of Andhra Pradesh, particularly famous from the temple town of Kakinada. Chitti (small) Kaja features multiple flaky layers soaked in sweet syrup. The layered texture represents the many blessings of Lord Venkateswara and is a beloved temple-town treat.",
    reviews: [
      { author: "Suryam B.", rating: 5, text: "Crispy layers soaked in syrup! Kakinada-style perfection." },
      { author: "Jyothi V.", rating: 5, text: "The flakiness is incredible. A true Andhra specialty!" }
    ]
  },

  {
    id: 65,
    name: "Madata Kaja",
    category: "Kaja & Kajikai",
    image: "/madata_kaja.jpg",
    ingredients: ["Maida Flour", "Sugar Syrup", "Ghee", "Cardamom"],
    tradition: "Madata Kaja is the larger, more indulgent version of the classic kaja. The word 'madata' means 'fold' in Telugu, referring to the multiple folds of dough that create its characteristic layered texture. This sweet is a pride of Coastal Andhra cuisine.",
    reviews: [
      { author: "Narasimha D.", rating: 5, text: "So many crispy layers! Pure Andhra craftsmanship." },
      { author: "Annapurna S.", rating: 4, text: "Generously soaked in syrup. Big and satisfying!" }
    ]
  },

  {
    id: 67,
    name: "Powder Kajikallu",
    category: "Kaja & Kajikai",
    image: "/powder_kajikallu.jpg",
    ingredients: ["Maida Flour", "Sugar Powder", "Coconut", "Ghee", "Cardamom", "Poppy Seeds"],
    tradition: "Powder Kajikallu are filled with a dry, powdered sugar-coconut mixture that gives a delightful contrast between the crispy shell and the sandy-sweet filling. This version is preferred for its longer shelf life, making it ideal for festival seasons.",
    reviews: [
      { author: "Manga T.", rating: 4, text: "The powder filling is unique! Crunchy and sweet." },
      { author: "Raghu B.", rating: 4, text: "Different from the kova version but equally delicious!" }
    ]
  },

  {
    id: 68,
    name: "DF Kajikallu",
    category: "Kaja & Kajikai",
    image: "/df_kajikallu.jpg",
    ingredients: ["Maida Flour", "Mixed Dry Fruits", "Sugar", "Ghee", "Cardamom", "Saffron"],
    tradition: "Dry Fruit Kajikallu is the premium offering that combines the traditional crescent-shaped dumpling with a luxurious dry fruit filling. This modern innovation is the perfect gift sweet, blending traditional artistry with contemporary flavors.",
    reviews: [
      { author: "Rajkumar M.", rating: 5, text: "Loaded with dry fruits! Premium quality at its best." },
      { author: "Lavanya R.", rating: 5, text: "Perfect for gifting. Everyone asks where we bought them!" }
    ]
  },

  // ═══════════════════════════════════════════
  // BADUSHA
  // ═══════════════════════════════════════════

  {
    id: 69,
    name: "Badusha",
    category: "Badusha",
    image: "/badusha.jpg",
    ingredients: ["Maida Flour", "Yogurt", "Sugar Syrup", "Ghee", "Cardamom", "Baking Soda"],
    tradition: "Badusha (also called Balushahi in North India) is believed to have been inspired by the Persian 'Bamieh'. It became a staple of South Indian sweet shops and is an essential part of the Diwali sweet box in Andhra Pradesh. The flaky, syrup-soaked texture makes it irresistible.",
    reviews: [
      { author: "Sarojini M.", rating: 5, text: "Flaky and syrupy! The ghee aroma is wonderful." },
      { author: "Chandra K.", rating: 5, text: "Crispy outside, soft inside. The perfect badusha!" }
    ]
  },

  {
    id: 70,
    name: "Chitti Badusha",
    category: "Badusha",
    image: "/chitti_badusha.jpg",
    ingredients: ["Maida Flour", "Yogurt", "Sugar Syrup", "Ghee", "Cardamom"],
    tradition: "Chitti (small) Badusha are bite-sized versions perfect for festival gift boxes and temple prasadam distribution. In many Andhra temples, small badushas are distributed as prasadam, making each small piece a carrier of divine blessings.",
    reviews: [
      { author: "Rani T.", rating: 5, text: "Perfect small size! Great for snacking and gifting." },
      { author: "Srinu B.", rating: 4, text: "Same great taste in a convenient small size!" }
    ]
  },

  // ═══════════════════════════════════════════
  // BOONDI
  // ═══════════════════════════════════════════

  {
    id: 75,
    name: "Sweet Boondi",
    category: "Boondi",
    image: "/sweet_boondi.jpg",
    ingredients: ["Besan (Gram Flour)", "Sugar Syrup", "Ghee", "Saffron", "Cardamom", "Rose Water"],
    tradition: "Sweet Boondi is an integral part of Indian religious ceremonies. From temple prasadam to wedding feasts, these tiny golden droplets soaked in sugar syrup symbolize abundant blessings. In many Indian homes, boondi is the first sweet offered to God during any puja.",
    reviews: [
      { author: "Tulasi M.", rating: 5, text: "Perfectly sweet and each boondi is evenly sized!" },
      { author: "Krishna G.", rating: 4, text: "Great quality boondi. We buy this for every puja at home." }
    ]
  },

  // ═══════════════════════════════════════════
  // PAPIDI
  // ═══════════════════════════════════════════

  {
    id: 76,
    name: "Papidi Loose",
    category: "Papidi",
    image: "/papdi_loose.jpg",
    ingredients: ["Maida Flour", "Sugar Syrup", "Ghee", "Cardamom"],
    tradition: "Papidi is a flaky, layered South Indian sweet similar to baklava but with Indian spicing. The multiple thin layers are painstakingly built by hand, and the 'loose' version offers the individual flaky sheets that dissolve on the tongue.",
    reviews: [
      { author: "Sarada K.", rating: 5, text: "So many layers! Each one melts in your mouth." },
      { author: "Naresh T.", rating: 4, text: "The flakiness is incredible. A skilled sweet to make!" }
    ]
  },

  {
    id: 77,
    name: "Papidi Pieces",
    category: "Papidi",
    image: "/papdi_peaces.jpg",
    ingredients: ["Maida Flour", "Sugar Syrup", "Ghee", "Cardamom"],
    tradition: "Papidi Pieces are the compact, cut form of this layered delicacy. The multiple layers when cut reveal a beautiful cross-section of craftsmanship. These are the preferred choice for gift boxes as they're easier to pack and serve.",
    reviews: [
      { author: "Varalakshmi B.", rating: 5, text: "Beautiful layers visible in each piece! Tastes amazing." },
      { author: "Mohan D.", rating: 4, text: "Great for gifting. The layered texture is wonderful!" }
    ]
  },

  // ═══════════════════════════════════════════
  // SPECIAL
  // ═══════════════════════════════════════════

  {
    id: 78,
    name: "Panner Jilebi",
    category: "Special",
    image: "/paneer_jilebi.jpg",
    ingredients: ["Paneer", "Maida Flour", "Sugar Syrup", "Saffron", "Ghee", "Cardamom", "Rose Water"],
    tradition: "Paneer Jalebi is a royal variant of India's beloved spiral sweet. While regular jalebi dates back to the 15th century, the paneer version adds richness and protein. Jalebi is so beloved in India that it has been declared the national sweet of Pakistan and is equally adored across Indian states.",
    reviews: [
      { author: "Kavitha S.", rating: 5, text: "The paneer adds such a unique richness! Incredible!" },
      { author: "Ramu T.", rating: 5, text: "Crispy, syrupy, and the paneer twist makes it special. A must-try!" }
    ]
  },

  {
    id: 139,
    name: "Potarekulu",
    category: "Special",
    image: "/potarekulu.jpg",
    ingredients: ["Fine Rice Batter (Jaya Rice)", "Pure Ghee", "Powdered Sugar", "Jaggery", "Cashews", "Almonds"],
    tradition: "Pootharekulu (or Potarekulu) is the legendary sweet of Atreyapuram, Andhra Pradesh. The name translates to 'coated sheet' in Telugu. Made by cooking wafer-thin sheets of rice starch on an inverted clay pot, then layering them with ghee, sugar, and dry fruits, this delicate sweet is a masterpiece of Andhra culinary heritage.",
    reviews: [
      { author: "Srinivas A.", rating: 5, text: "Authentic Atreyapuram taste! Flaky, sweet, and rich in ghee." },
      { author: "Padma L.", rating: 5, text: "The sheets are paper-thin and melt in your mouth. Exquisite!" }
    ]
  },

  {
    id: 140,
    name: "Ghevar",
    category: "Special",
    image: "/ghewar.jpg",
    ingredients: ["Maida Flour", "Ghee", "Ice Water", "Sugar Syrup", "Rabri", "Saffron", "Almonds", "Pistachios"],
    tradition: "Ghevar is a disc-shaped sweet cake from Rajasthan, traditionally prepared during the Teej and Raksha Bandhan festivals. Made using a special technique where batter is dropped into hot ghee to create a honeycomb-like lace, it is soaked in syrup and topped with rich rabri and silver leaf, symbolizing seasonal joy.",
    reviews: [
      { author: "Amit S.", rating: 5, text: "Perfect honeycomb structure! Crispy, rich, and delicious with rabri." },
      { author: "Nisha K.", rating: 5, text: "Authentic Rajasthani taste. Best Ghevar in the region!" }
    ]
  },

  // ═══════════════════════════════════════════
  // HOT & SAVORY
  // ═══════════════════════════════════════════


  // --- MIXTURES ---

  {
    id: 79,
    name: "Boondhi Mixture",
    category: "Hot & Savory",
    image: "/boondhi_mixture.jpg",
    ingredients: ["Besan Boondi", "Peanuts", "Curry Leaves", "Red Chili", "Salt", "Oil", "Asafoetida"],
    tradition: "Boondi Mixture is the quintessential Indian tea-time snack. Every region has its own version — the South adds curry leaves and mustard seeds, while the North prefers more sev. This crunchy mix is also a staple at all Indian railway stations, sustaining millions of travelers daily.",
    reviews: [
      { author: "Ramesh K.", rating: 5, text: "The perfect chai companion! Crunchy and spicy." },
      { author: "Lakshmi V.", rating: 5, text: "Fresh and not too oily. The curry leaves add great flavor!" }
    ]
  },

  {
    id: 80,
    name: "Delhi Mixture",
    category: "Hot & Savory",
    image: "/delhi_mixture.jpg",
    ingredients: ["Besan Sev", "Peanuts", "Cornflakes", "Green Peas", "Cashews", "Spices", "Oil"],
    tradition: "Delhi Mixture is the bold, spicier cousin of South Indian mixtures. Originating from Chandni Chowk's famous namkeen shops, this North Indian style features a wider variety of ingredients and a more assertive spice profile, reflecting Delhi's role as India's melting pot.",
    reviews: [
      { author: "Vivek S.", rating: 5, text: "The North Indian spice hit is addictive! Love the variety of textures." },
      { author: "Priti M.", rating: 4, text: "Different from our local mixture — but in a great way!" }
    ]
  },

  {
    id: 99,
    name: "Ragi Mixture",
    category: "Hot & Savory",
    image: "/ragi_mixture.jpg",
    ingredients: ["Ragi (Finger Millet) Flour", "Rice Flour", "Peanuts", "Curry Leaves", "Red Chili Powder", "Cumin Seeds", "Oil", "Salt"],
    tradition: "Ragi (finger millet) Mixture is a modern health-conscious addition to the traditional namkeen repertoire. Ragi has been cultivated in South India for over 4,000 years and is prized for its calcium and iron content. This mixture brings ancient grain nutrition into the beloved mixture format.",
    reviews: [
      { author: "Kavitha N.", rating: 5, text: "Healthy and delicious! The ragi flavor adds a lovely nuttiness." },
      { author: "Anil K.", rating: 4, text: "Finally a healthy mixture that actually tastes good!" }
    ]
  },

  {
    id: 100,
    name: "Variety Mixture",
    category: "Hot & Savory",
    image: "/variety_mixture.jpg",
    ingredients: ["Besan Sev", "Boondi", "Peanuts", "Cashews", "Raisins", "Cornflakes", "Curry Leaves", "Mixed Spices", "Oil"],
    tradition: "Variety Mixture is the grand ensemble of Indian namkeen — combining every beloved snack element into one harmonious mix. With sev, boondi, nuts, and multiple spiced components, each handful delivers a different flavor adventure. It's the mixtape of Indian snacking culture.",
    reviews: [
      { author: "Subba Rao M.", rating: 5, text: "So many textures and flavors in one bite! The best variety." },
      { author: "Anitha G.", rating: 5, text: "Every handful is different. Love the mix of sweet and spicy!" }
    ]
  },

  {
    id: 101,
    name: "Big Saggubiyam Mixture",
    category: "Hot & Savory",
    image: "/big_saggubiyam_mixture.jpg",
    ingredients: ["Large Sabudana (Sago/Tapioca Pearls)", "Peanuts", "Red Chili Powder", "Curry Leaves", "Salt", "Oil", "Turmeric"],
    tradition: "Saggubiyam (sago/tapioca) Mixture uses large sago pearls that puff up into airy, crunchy balls when deep-fried. Originally a fasting food in Hindu tradition, sago snacks have become everyday favorites. The big pearls create satisfying, cloud-like puffs that shatter delightfully with each bite.",
    reviews: [
      { author: "Rajesh V.", rating: 5, text: "The big sago puffs are so light and crunchy! Unique texture." },
      { author: "Manga T.", rating: 4, text: "Love the airy crunch. Perfect for snacking!" }
    ]
  },

  {
    id: 102,
    name: "Small Saggubiyam Mixture",
    category: "Hot & Savory",
    image: "/small_saggubiyam_mixture.jpg",
    ingredients: ["Small Sabudana (Sago/Tapioca Pearls)", "Peanuts", "Red Chili Powder", "Curry Leaves", "Salt", "Oil", "Turmeric"],
    tradition: "Small Saggubiyam Mixture uses finer sago pearls that create a denser, crunchier texture compared to the big version. The smaller pearls absorb more spice coating, delivering a more intense flavor. This version is preferred by those who enjoy a tighter, more satisfying crunch.",
    reviews: [
      { author: "Sujatha M.", rating: 5, text: "More crunchy than the big version! Great spice level." },
      { author: "Prasad K.", rating: 4, text: "The small pearls have more flavor. Very addictive!" }
    ]
  },

  {
    id: 103,
    name: "Marwadi Mixture",
    category: "Hot & Savory",
    image: "/marwadi_mixture.jpg",
    ingredients: ["Moth Dal", "Besan Sev", "Peanuts", "Green Peas", "Raisins", "Red Chili", "Chaat Masala", "Oil", "Salt"],
    tradition: "Marwadi Mixture hails from the Marwar region of Rajasthan, home to India's most famous namkeen traditions. The Marwari community's mercantile heritage spread their distinctive snack recipes across India. This mixture features a unique sweet-salty-spicy balance with the signature Rajasthani use of moth dal.",
    reviews: [
      { author: "Lakshmi R.", rating: 5, text: "The Rajasthani flavors are authentic! Love the moth dal crunch." },
      { author: "Kishan M.", rating: 5, text: "Different from our local mixtures — but absolutely delicious!" }
    ]
  },

  {
    id: 108,
    name: "Maramaralu Mixture",
    category: "Hot & Savory",
    image: "/maramaralu_mixture.jpg",
    ingredients: ["Maramaralu (Puffed Rice)", "Peanuts", "Curry Leaves", "Red Chili Powder", "Mustard Seeds", "Turmeric", "Salt", "Oil"],
    tradition: "Maramaralu (puffed rice) Mixture is the lightest and most airy of all namkeen varieties. Puffed rice has been a staple of Indian snacking for millennia — from Bengal's jhalmuri to Maharashtra's bhel puri. The Telugu version tempered with curry leaves and mustard seeds is distinctly South Indian.",
    reviews: [
      { author: "Bhagyamma S.", rating: 5, text: "So light and crunchy! The puffed rice absorbs all the spice perfectly." },
      { author: "Ramu K.", rating: 4, text: "My go-to evening snack. Light, flavorful, and satisfying!" }
    ]
  },

  {
    id: 143,
    name: "Navratan Mixture",
    category: "Hot & Savory",
    image: "/navratan_mixture.jpg",
    ingredients: ["Besan Sev", "Boondi", "Lentils (Masoor)", "Moong Dal", "Peanuts", "Cashews", "Raisins", "Potato Sticks", "Spice Blend"],
    tradition: "Navratan (meaning 'nine gems') Mixture is the royal blend of Indian savory snacks. True to its name, it contains nine distinct crispy elements, combining savory sev, spiced lentils, peanuts, and dry fruits like raisins and cashews. It represents the rich diversity of texture in royal culinary traditions.",
    reviews: [
      { author: "Ravi G.", rating: 5, text: "Love the combination of sweet raisins and spicy sev. True gem of mixtures!" },
      { author: "Anitha V.", rating: 5, text: "Packed with cashews and peanuts. Very high quality and delicious!" }
    ]
  },


  // --- BOONDHI ---

  {
    id: 95,
    name: "Boondhi",
    category: "Hot & Savory",
    image: "/boondhi.jpg",
    ingredients: ["Besan (Gram Flour)", "Salt", "Red Chili Powder", "Asafoetida", "Curry Leaves", "Oil"],
    tradition: "Plain savory Boondhi is the backbone of South Indian snacking. These tiny, crisp gram flour droplets are seasoned with chili and curry leaves, making them the simplest yet most addictive namkeen. In Andhra homes, a jar of boondhi is always within arm's reach for unexpected guests.",
    reviews: [
      { author: "Srinivas G.", rating: 5, text: "Crispy and perfectly seasoned. The curry leaf aroma is wonderful!" },
      { author: "Padma V.", rating: 4, text: "Simple but irresistible. Great with evening tea." }
    ]
  },

  {
    id: 96,
    name: "Sanna Boondhi",
    category: "Hot & Savory",
    image: "/sanna_boondhi.jpg",
    ingredients: ["Fine Besan (Gram Flour)", "Salt", "Red Chili Powder", "Asafoetida", "Curry Leaves", "Oil"],
    tradition: "Sanna (fine/small) Boondhi uses a finer sieve to create delicate, tiny droplets that are even crunchier than regular boondhi. The smaller size means more surface area for the spices to cling to, delivering an intense flavor punch in every handful. A favorite in Guntur's tea stalls.",
    reviews: [
      { author: "Sarada M.", rating: 5, text: "So tiny and crunchy! More flavorful than regular boondhi." },
      { author: "Venkat R.", rating: 5, text: "The fine texture makes it melt in your mouth. Superb quality!" }
    ]
  },


  // --- CHEKKALU ---

  {
    id: 85,
    name: "Masala Chekkalu",
    category: "Hot & Savory",
    image: "/masala_chekkalu.jpg",
    ingredients: ["Rice Flour", "Chili Powder", "Cumin Seeds", "Sesame Seeds", "Butter", "Salt"],
    tradition: "Chekkalu (Rice Crackers) are a traditional Telugu snack made during Diwali and Sankranti. The masala version adds a spicy kick to the crunchy rice cracker base. Making chekkalu at home is a family activity where everyone sits together to shape each piece by hand.",
    reviews: [
      { author: "Padmavathi N.", rating: 5, text: "The masala flavor is just right. Not too spicy!" },
      { author: "Venu G.", rating: 4, text: "Crunchy and flavorful. Great with tea!" }
    ]
  },

  {
    id: 86,
    name: "Butter Chekkalu",
    category: "Hot & Savory",
    image: "/butter_chekkalu.jpg",
    ingredients: ["Rice Flour", "Butter", "Cumin Seeds", "Sesame Seeds", "Salt", "Green Chili"],
    tradition: "Butter Chekkalu are the richer, more indulgent version of traditional rice crackers. The butter adds a golden crispiness and rich flavor that makes these an irresistible snack. They represent the Andhra love for bold, buttery flavors in savory snacks.",
    reviews: [
      { author: "Saroja K.", rating: 5, text: "The butter flavor makes all the difference! So rich and crunchy." },
      { author: "Hari M.", rating: 4, text: "Can't stop at one! The buttery taste is addictive." }
    ]
  },

  {
    id: 118,
    name: "Chitti Chekkalu",
    category: "Hot & Savory",
    image: "/chitti_chekkalu.jpg",
    ingredients: ["Rice Flour", "Cumin Seeds", "Sesame Seeds", "Red Chili Powder", "Butter", "Salt", "Oil"],
    tradition: "Chitti (small) Chekkalu are bite-sized rice crackers that are easy to snack on. Their petite size makes them ideal for children's tiffin boxes and for serving with afternoon tea. In Telugu homes, making chitti chekkalu is a family affair — children press the tiny discs while elders supervise the frying.",
    reviews: [
      { author: "Anuradha K.", rating: 5, text: "Perfectly sized for snacking! My children love these." },
      { author: "Durga Rao P.", rating: 4, text: "Small but packed with flavor. Great in kids' lunch boxes!" }
    ]
  },

  {
    id: 119,
    name: "Saggubiyam Chekkalu",
    category: "Hot & Savory",
    image: "/saggubiyam_chekkalu.jpg",
    ingredients: ["Sabudana (Sago/Tapioca)", "Rice Flour", "Cumin Seeds", "Red Chili Powder", "Salt", "Oil"],
    tradition: "Saggubiyam (sago) Chekkalu combine tapioca pearls with rice flour to create an incredibly light, airy cracker. When fried, the sago puffs up, creating tiny bubbles throughout the chekkalu that shatter with a satisfying crunch. These are a must-have Diwali snack in many Andhra homes.",
    reviews: [
      { author: "Kanaka Durga M.", rating: 5, text: "So airy and light! The sago makes them uniquely crunchy." },
      { author: "Ravi Kumar S.", rating: 5, text: "The bubbled texture is amazing. Best chekkalu for Diwali!" }
    ]
  },

  {
    id: 123,
    name: "Tapala Chekkalu",
    category: "Hot & Savory",
    image: "/tapala_chekkalu.jpg",
    ingredients: ["Rice Flour", "Sesame Seeds", "Cumin Seeds", "Red Chili Powder", "Curry Leaves", "Salt", "Oil"],
    tradition: "Tapala Chekkalu are flat, pressed rice crackers made by flattening the dough on a wet cloth (tapala) before frying. This traditional pressing method creates ultra-thin, extra-crispy crackers. The technique has been passed down through Telugu generations and is considered a mark of cooking skill.",
    reviews: [
      { author: "Savitramma N.", rating: 5, text: "Paper-thin and incredibly crunchy! Old-fashioned perfection." },
      { author: "Prasanna K.", rating: 4, text: "The tapala technique really makes a difference. So crispy!" }
    ]
  },


  // --- MURUKULU ---

  {
    id: 128,
    name: "Murukulu",
    category: "Hot & Savory",
    image: "/murukulu.jpg",
    ingredients: ["Rice Flour", "Urad Dal Flour", "Cumin Seeds", "Sesame Seeds", "Asafoetida", "Salt", "Oil"],
    tradition: "Murukulu (Murukku) — meaning 'twisted' in Tamil — are iconic South Indian spiral snacks pressed through a mould and deep-fried. This ancient snack has been made for centuries during Diwali and Karthigai Deepam. The art of pressing perfect spirals is a skill mastered through years of practice in every South Indian kitchen.",
    reviews: [
      { author: "Seetamma V.", rating: 5, text: "Classic murukku! Perfectly twisted and crunchy." },
      { author: "Rajendra P.", rating: 5, text: "The crunch of fresh murukku is unmatched. Traditional perfection!" }
    ]
  },


  // --- CHAKRALU ---

  {
    id: 116,
    name: "Challa Chakralu",
    category: "Hot & Savory",
    image: "/challa_chakralu.jpg",
    ingredients: ["Rice Flour", "Buttermilk (Challa)", "Cumin Seeds", "Sesame Seeds", "Red Chili Powder", "Salt", "Oil"],
    tradition: "Challa (buttermilk) Chakralu use tangy buttermilk in the dough, giving these spiral crackers a distinctive sour-spicy flavor. Buttermilk is sacred in Telugu culture — offered to Lord Vishnu and consumed daily for digestion. These chakralu carry that cultural significance in every tangy, crunchy bite.",
    reviews: [
      { author: "Vijaya Lakshmi S.", rating: 5, text: "The buttermilk tanginess is so unique! Perfectly crunchy." },
      { author: "Nagaraju T.", rating: 5, text: "My favorite chakralu! The tangy flavor is unbeatable." }
    ]
  },

  {
    id: 117,
    name: "Minapa Chakralu",
    category: "Hot & Savory",
    image: "/minapa_chakralu.jpg",
    ingredients: ["Minapa Pappu (Urad Dal Flour)", "Rice Flour", "Cumin Seeds", "Sesame Seeds", "Black Pepper", "Curry Leaves", "Salt", "Oil"],
    tradition: "Minapa (black gram) Chakralu feature urad dal flour that adds a rich, earthy depth to the classic spiral cracker. Black gram chakralu are traditionally made during Sankranti and Diwali in Andhra households. The urad dal gives them extra protein and a more satisfying, nutty crunch.",
    reviews: [
      { author: "Bhavani R.", rating: 5, text: "The urad dal flavor is rich and earthy. Festival favorite!" },
      { author: "Srinu M.", rating: 4, text: "More substantial than regular chakralu. Love the protein boost!" }
    ]
  },

  {
    id: 126,
    name: "Vam Chakralu",
    category: "Hot & Savory",
    image: "/vam_chakralu.jpg",
    ingredients: ["Rice Flour", "Urad Dal Flour", "Cumin Seeds", "Sesame Seeds", "Red Chili Powder", "Salt", "Oil"],
    tradition: "Vam Chakralu are large, spiral-shaped rice crackers — 'Vam' meaning big/full-sized in Telugu. These impressive crackers are pressed using a traditional brass mould (achchu) and deep-fried whole. Their large size makes them a showpiece snack, often displayed prominently at festival gatherings.",
    reviews: [
      { author: "Annapurna Devi S.", rating: 5, text: "Huge spirals! Impressive size and great crunch." },
      { author: "Bala Krishna P.", rating: 5, text: "The full-size chakralu are the real deal. Perfect for festivals!" }
    ]
  },


  // --- PAKODI ---

  {
    id: 84,
    name: "Palli Pakodi",
    category: "Hot & Savory",
    image: "/palli_pakodi.jpg",
    ingredients: ["Peanuts", "Besan (Gram Flour)", "Rice Flour", "Red Chili", "Curry Leaves", "Oil", "Salt"],
    tradition: "Palli (peanut) Pakodi is the beloved snack of Andhra Pradesh — crunchy peanut fritters that are the perfect companion for evening tea or coffee. In Telugu homes, the sound of pakodi being fried is the signal that guests are expected and hospitality is in full swing.",
    reviews: [
      { author: "Sita G.", rating: 5, text: "Crunchy and spicy! The peanut crunch is addictive." },
      { author: "Krishna D.", rating: 5, text: "Best palli pakodi in the market. Always fresh!" }
    ]
  },

  {
    id: 115,
    name: "Cheka Pakodi",
    category: "Hot & Savory",
    image: "/cheka_pakodi.jpg",
    ingredients: ["Rice Flour", "Besan (Gram Flour)", "Red Chili Powder", "Sesame Seeds", "Cumin Seeds", "Curry Leaves", "Butter", "Salt", "Oil"],
    tradition: "Cheka Pakodi combines the best of two worlds — the crispness of chekkalu with the richness of pakodi. This hybrid snack from Andhra kitchens features a rice and gram flour base studded with aromatic seeds, creating a snack that is both sturdy and intensely flavorful.",
    reviews: [
      { author: "Varalakshmi N.", rating: 5, text: "The best of both worlds! Crunchy like chekkalu, rich like pakodi." },
      { author: "Prabhakar M.", rating: 4, text: "Great texture and flavor. A unique Andhra snack!" }
    ]
  },

  {
    id: 127,
    name: "Kaju Pakodi",
    category: "Hot & Savory",
    image: "/kaju_pakodi.jpg",
    ingredients: ["Cashew Nuts", "Besan (Gram Flour)", "Rice Flour", "Red Chili Powder", "Curry Leaves", "Salt", "Oil"],
    tradition: "Kaju Pakodi are premium cashew fritters where whole cashews are coated in spiced gram flour batter and deep-fried. This luxury snack combines the richness of cashews with the crunch of pakodi. Served at weddings and VIP gatherings, kaju pakodi represents the premium tier of Andhra namkeen.",
    reviews: [
      { author: "Srinivasa Rao G.", rating: 5, text: "Whole cashews in each pakodi! True premium snacking." },
      { author: "Jaya Lakshmi M.", rating: 5, text: "Rich, crunchy, and loaded with cashews. Absolutely worth it!" }
    ]
  },


  // --- PUSA ---

  {
    id: 129,
    name: "Sannapusa",
    category: "Hot & Savory",
    image: "/sannapusa.jpg",
    ingredients: ["Rice Flour", "Jaggery", "Sesame Seeds", "Cardamom", "Ghee", "Oil"],
    tradition: "Sannapusa are small, puffed sweet rice balls — a traditional Telugu snack where rice flour dough is sweetened with jaggery and deep-fried until it puffs up. 'Sanna' means small in Telugu. These airy, golden puffs are a beloved Sankranti delicacy, symbolizing abundance and prosperity.",
    reviews: [
      { author: "Rama Devi M.", rating: 5, text: "Light, puffy, and perfectly sweet! A Sankranti must-have." },
      { author: "Harinath K.", rating: 4, text: "Airy and crispy with jaggery sweetness. Traditional and delicious!" }
    ]
  },

  {
    id: 130,
    name: "Vam Pusa",
    category: "Hot & Savory",
    image: "/vam_pusa.jpg",
    ingredients: ["Rice Flour", "Jaggery", "Sesame Seeds", "Cardamom", "Coconut", "Ghee", "Oil"],
    tradition: "Vam (big) Pusa are the larger version of the traditional puffed rice balls. The bigger size allows for a softer interior that contrasts beautifully with the crispy exterior. Often enriched with grated coconut, these generous puffs are a centerpiece of the Telugu festival snack platter.",
    reviews: [
      { author: "Padmavathi G.", rating: 5, text: "Big, beautiful puffs! The coconut filling is a lovely surprise." },
      { author: "Satya Narayana R.", rating: 4, text: "Crispy outside, soft inside. The perfect festival treat!" }
    ]
  },


  // --- CHIPS ---

  {
    id: 94,
    name: "Potato Chips",
    category: "Hot & Savory",
    image: "/potato_chips.webp",
    ingredients: ["Potatoes", "Salt", "Red Chili Powder", "Oil"],
    tradition: "Indian-style potato chips are thinner, crispier, and spicier than their Western counterparts. Made fresh in sweet shops across India, these chips are a testament to the Indian approach of taking a simple ingredient and elevating it with bold spicing and expert frying technique.",
    reviews: [
      { author: "Kiran T.", rating: 5, text: "Thin, crispy, and perfectly spiced! Freshly made." },
      { author: "Ravi L.", rating: 4, text: "Way better than packaged chips. The freshness shows!" }
    ]
  },


  // --- SAMOSA & KACHORI ---

  {
    id: 88,
    name: "Samosa",
    category: "Hot & Savory",
    image: "/samosa.jpg",
    ingredients: ["Maida Flour", "Potatoes", "Green Peas", "Cumin", "Coriander", "Green Chili", "Oil"],
    tradition: "The Samosa arrived in India through Central Asian traders in the 14th century and became India's most iconic snack. From street corners to five-star hotels, the triangular stuffed pastry transcends all social boundaries. It is India's contribution to the world's greatest street foods.",
    reviews: [
      { author: "Arun B.", rating: 5, text: "Crispy crust, perfectly spiced potato filling! Classic!" },
      { author: "Meera K.", rating: 5, text: "Hot, fresh samosas from Murali Sweets — the best in Guntur!" }
    ]
  },

  {
    id: 89,
    name: "Dry Fruit Samosa",
    category: "Hot & Savory",
    image: "/dry_fruit_samosa.jpg",
    ingredients: ["Maida Flour", "Mixed Dry Fruits", "Coconut", "Sugar", "Ghee", "Cardamom"],
    tradition: "Dry Fruit Samosa is a sweet variant of the traditional samosa, filled with a mixture of chopped dry fruits instead of potatoes. This premium offering combines the familiar shape of India's beloved snack with a luxurious filling, making it a popular Diwali gift item.",
    reviews: [
      { author: "Pallavi M.", rating: 5, text: "Sweet samosa with dry fruits — what a genius idea!" },
      { author: "Rohit S.", rating: 4, text: "Perfect blend of savory shell and sweet filling. Unique!" }
    ]
  },

  {
    id: 90,
    name: "Kachori",
    category: "Hot & Savory",
    image: "/kachori.jpg",
    ingredients: ["Maida Flour", "Moong Dal", "Spices", "Green Chili", "Fennel Seeds", "Oil"],
    tradition: "Kachori is a beloved Indian snack from Rajasthan, where the Pyaaz ki Kachori of Jodhpur is legendary. The crispy shell filled with spiced dal or onion mixture is a testament to Indian culinary ingenuity — transforming simple ingredients into an extraordinary snack experience.",
    reviews: [
      { author: "Suman R.", rating: 5, text: "Perfectly flaky and the filling is so flavorful!" },
      { author: "Dinesh P.", rating: 5, text: "Hot kachori with green chutney — paradise!" }
    ]
  },


  // --- GAVVALU ---

  {
    id: 92,
    name: "Sweet Gavvalu",
    category: "Hot & Savory",
    image: "/sweet_gavvalu.jpg",
    ingredients: ["Maida Flour", "Sugar Syrup", "Ghee", "Cardamom"],
    tradition: "Gavvalu are shell-shaped sweet snacks from Andhra Pradesh, their name literally meaning 'shells' in Telugu. The tiny, curved shapes are hand-rolled one by one and deep-fried before being coated in sugar syrup. This labor-intensive process makes each piece a testament to patience and craftsmanship.",
    reviews: [
      { author: "Suhasini P.", rating: 5, text: "Each tiny shell is perfect! So much skill in each piece." },
      { author: "Raju G.", rating: 4, text: "Crunchy little shells coated in syrup. Addictive!" }
    ]
  },

  {
    id: 114,
    name: "Hot Gavvalu",
    category: "Hot & Savory",
    image: "/hot_gavvalu.webp",
    ingredients: ["Maida Flour", "Rice Flour", "Red Chili Powder", "Cumin Seeds", "Sesame Seeds", "Ajwain", "Salt", "Oil"],
    tradition: "Hot Gavvalu are the spicy counterpart of sweet gavvalu — shell-shaped snacks but with a fiery chili kick. Each tiny shell is hand-rolled and deep-fried to golden perfection. While sweet gavvalu are for celebrations, hot gavvalu are for everyday snacking with a cup of strong Andhra filter coffee.",
    reviews: [
      { author: "Sarojini P.", rating: 5, text: "Spicy little shells! Perfect crunch and heat." },
      { author: "Krishna Murthy G.", rating: 4, text: "Love the shape and the kick. Great chai-time snack!" }
    ]
  },


  // --- ATUKULU SNACKS ---

  {
    id: 124,
    name: "Atukulu",
    category: "Hot & Savory",
    image: "/atukulu.jpg",
    ingredients: ["Atukulu (Flattened Rice/Poha)", "Peanuts", "Curry Leaves", "Red Chili Powder", "Mustard Seeds", "Turmeric", "Salt", "Oil"],
    tradition: "Atukulu (flattened rice / poha) is one of India's oldest processed foods, dating back thousands of years. When fried and seasoned with South Indian tempering, these flat rice flakes become irresistibly crunchy. Atukulu is an essential part of the Andhra snack spread, served at every tea-time gathering.",
    reviews: [
      { author: "Lalitha M.", rating: 5, text: "Crunchy poha with perfect masala! A complete tea-time treat." },
      { author: "Ganesh V.", rating: 4, text: "Light, crispy, and full of flavor. Classic Andhra atukulu!" }
    ]
  },


  // --- HOT SPECIALS ---

  {
    id: 111,
    name: "Cornflex",
    category: "Hot & Savory",
    image: "/cornflex.jpg",
    ingredients: ["Cornflakes", "Peanuts", "Curry Leaves", "Red Chili Powder", "Mustard Seeds", "Turmeric", "Salt", "Oil"],
    tradition: "Cornflex is India's brilliant reinvention of Western breakfast cereal into a spicy snack. Cornflakes are tempered with curry leaves, mustard seeds, and chili to create a uniquely Indian treat. This cross-cultural innovation reflects India's genius for absorbing global ingredients and making them completely its own.",
    reviews: [
      { author: "Madhavi P.", rating: 5, text: "Cornflakes turned spicy! Such a creative snack." },
      { author: "Satish G.", rating: 4, text: "Crunchy and full of flavor. Perfect party snack!" }
    ]
  },

  {
    id: 112,
    name: "Dalmudi",
    category: "Hot & Savory",
    image: "/dalmudi.jpg",
    ingredients: ["Chana Dal", "Moong Dal", "Urad Dal", "Red Chili Powder", "Black Pepper", "Curry Leaves", "Asafoetida", "Salt", "Oil"],
    tradition: "Dalmudi is a triple-dal powerhouse snack combining fried chana, moong, and urad dal. Each dal brings a different texture and flavor — chana for nutty crunch, moong for sweetness, and urad for earthiness. This protein-rich snack is a staple in Andhra lunch boxes and bus journey provisions.",
    reviews: [
      { author: "Venkaiah N.", rating: 5, text: "Three dals in one — crunchy, spicy, and protein-packed!" },
      { author: "Bharathi S.", rating: 5, text: "The perfect travel snack. Always pack some for train journeys!" }
    ]
  },

  {
    id: 142,
    name: "Bajji",
    category: "Hot & Savory",
    image: "/bajji.jpg",
    ingredients: ["Mirchi/Potato/Banana", "Besan (Gram Flour)", "Rice Flour", "Ajwain", "Salt", "Baking Soda", "Oil", "Chaat Masala"],
    tradition: "Bajji is the quintessential Indian street food — vegetables like long green chilies (Mirchi), potatoes, or raw bananas dipped in spiced gram flour batter and deep-fried. In Guntur, 'Mirchi Bajji' served with raw onions and lemon is a legendary street delicacy enjoyed on rainy evenings.",
    reviews: [
      { author: "Bhaskar T.", rating: 5, text: "Hot, crispy, and spicy! The Guntur-style mirchi bajji is spot on." },
      { author: "Lakshmi D.", rating: 4, text: "Perfect batter coating, not too heavy. Love it with chai!" }
    ]
  },


  // --- DRY FRUIT NAMKEEN ---

  {
    id: 82,
    name: "Dry Fruit Mixture",
    category: "Hot & Savory",
    image: "/dry_fruit_mixture.jpg",
    ingredients: ["Cashews", "Almonds", "Raisins", "Besan Sev", "Curry Leaves", "Spices", "Ghee"],
    tradition: "The premium Dry Fruit Mixture represents the luxurious side of Indian namkeen culture. Packed with roasted nuts and fine spices, this is the preferred savory for hosting VIP guests and serving during corporate events and upscale celebrations.",
    reviews: [
      { author: "Anil P.", rating: 5, text: "Loaded with cashews and almonds! Pure premium." },
      { author: "Sunitha K.", rating: 5, text: "We serve this to our guests. Everyone asks for the source!" }
    ]
  },

  {
    id: 132,
    name: "Kaju Fry",
    category: "Hot & Savory",
    image: "/kaju_fry.jpg",
    ingredients: ["Cashew Nuts", "Salt", "Black Pepper", "Red Chili Powder", "Turmeric", "Oil"],
    tradition: "Kaju Fry features premium whole cashews deep-fried and seasoned with a special spice blend. The frying process brings out the natural sweetness of cashews while the spice coating adds a savory kick. A luxury snack reserved for special occasions and a popular accompaniment to evening drinks.",
    reviews: [
      { author: "Rama Rao G.", rating: 5, text: "Golden, crunchy cashews with perfect seasoning! Premium quality." },
      { author: "Indira N.", rating: 5, text: "The best fried cashews in Guntur. Worth every rupee!" }
    ]
  },


  // --- TRADITIONAL SNACKS ---

  {
    id: 93,
    name: "Vennundalu",
    category: "Hot & Savory",
    image: "/vennundalu.jpg",
    ingredients: ["Butter (Venna)", "Rice Flour", "Sugar", "Cardamom"],
    tradition: "Vennundalu — meaning 'butter balls' in Telugu — are rich, crumbly cookies made with pure butter. These traditional Andhra cookies are a must during Sankranti celebrations and are often prepared alongside ariselu as part of the complete festival spread.",
    reviews: [
      { author: "Bhavani M.", rating: 5, text: "Melt-in-mouth butter cookies! Pure Andhra tradition." },
      { author: "Chandra R.", rating: 5, text: "The butter flavor is so pure and rich. Can't eat just one!" }
    ]
  },


  // --- FRIED SNACKS ---

  {
    id: 121,
    name: "Madras Vadalu",
    category: "Hot & Savory",
    image: "/madras_vadalu.jpeg",
    ingredients: ["Urad Dal Flour", "Rice Flour", "Black Pepper", "Cumin Seeds", "Curry Leaves", "Asafoetida", "Salt", "Oil"],
    tradition: "Madras Vadalu are crispy, deep-fried lentil fritters inspired by the snack traditions of Madras (Chennai). The combination of urad dal and rice flour creates a dense, crunchy cracker spiced with pepper and asafoetida. These are a staple of South Indian festival snack platters.",
    reviews: [
      { author: "Padmini G.", rating: 5, text: "The pepper bite is wonderful! Authentic Madras flavor." },
      { author: "Chandra Sekhar R.", rating: 4, text: "Crunchy and full of flavor. Reminds me of Chennai trips!" }
    ]
  },


  // --- CRISPY SPECIALS ---

  {
    id: 122,
    name: "Big Chekodi",
    category: "Hot & Savory",
    image: "/big_chekodi.jpg",
    ingredients: ["Urad Dal Flour", "Rice Flour", "Red Chili Powder", "Cumin Seeds", "Black Pepper", "Asafoetida", "Salt", "Oil"],
    tradition: "Big Chekodi (Chegodilu) are ring-shaped, deep-fried lentil snacks that are a Telugu specialty. The ring shape allows for even frying, creating a uniformly crunchy snack. Chekodi is a must-have during Sankranti and Bathukamma festivals, symbolizing the circle of life and seasonal abundance.",
    reviews: [
      { author: "Nirmala B.", rating: 5, text: "Big, crunchy rings! The asafoetida flavor is perfect." },
      { author: "Vamsi K.", rating: 5, text: "Authentic Telugu chegodilu. Takes me back to my childhood!" }
    ]
  },

  {
    id: 131,
    name: "Vam Kaja",
    category: "Hot & Savory",
    image: "/vam_kaja.jpg",
    ingredients: ["Maida Flour", "Sugar Syrup", "Ghee", "Cardamom", "Baking Soda"],
    tradition: "Vam (big) Kaja is the full-sized version of the legendary South Indian flaky sweet. Each kaja has dozens of paper-thin layers that shatter upon biting, releasing the absorbed sugar syrup. The larger size makes the layering even more dramatic — a testament to the pastry craft perfected in Andhra sweet shops.",
    reviews: [
      { author: "Satyavathi K.", rating: 5, text: "So many flaky layers! The syrup soaks in perfectly." },
      { author: "Veeraiah M.", rating: 5, text: "Best kaja I've had. The big size lets you truly enjoy the layers!" }
    ]
  },

  {
    id: 134,
    name: "Bakarwadi",
    category: "Hot & Savory",
    image: "/bakarwadi.jpg",
    ingredients: ["Maida Flour", "Besan (Gram Flour)", "Coconut", "Sesame Seeds", "Poppy Seeds", "Tamarind", "Jaggery", "Red Chili", "Cumin", "Oil"],
    tradition: "Bakarwadi is a Maharashtrian masterpiece — crispy spiral rolls with a spiced filling of coconut, sesame, and a tangy-sweet tamarind-jaggery paste. Created by Pune's legendary Chitale Bandhu, this snack has conquered all of India. Each spiral encases layers of complex flavors that unfold with every bite.",
    reviews: [
      { author: "Swarupa R.", rating: 5, text: "The sweet-spicy-tangy spiral is incredible! Authentic Maharashtrian taste." },
      { author: "Venkatesh D.", rating: 5, text: "Best bakarwadi outside Maharashtra! Every bite has layers of flavor." }
    ]
  },

  {
    id: 144,
    name: "Chekodi",
    category: "Hot & Savory",
    image: "/chekodi.jpg",
    ingredients: ["Rice Flour", "Moong Dal", "Sesame Seeds", "Cumin Seeds", "Butter", "Red Chili Powder", "Turmeric", "Salt", "Oil"],
    tradition: "Chekodi (Chegodilu) is a popular South Indian ring-shaped snack from Andhra Pradesh. With its crispy texture and golden color, it is seasoned with sesame and cumin seeds. Prepared during festivals like Krishna Janmashtami and Diwali, it is a favorite among children and adults alike.",
    reviews: [
      { author: "Rambabu P.", rating: 5, text: "Extremely crispy and fresh! Perfect ring shape and very tasty." },
      { author: "Srilatha K.", rating: 5, text: "Tastes exactly like traditional home-made chegodilu. Superb!" }
    ]
  }
];

export default menu;