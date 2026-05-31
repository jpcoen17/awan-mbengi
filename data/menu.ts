export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  tag?: string;
};

export const menuCategories = [
  { id: "all", label: "Semua" },
  { id: "coffee", label: "Coffee" },
  { id: "tea-wedang", label: "Tea & Wedang" },
  { id: "non-coffee", label: "Non Coffee" },
  { id: "food", label: "Food" },
  { id: "sweet-bite", label: "Sweet Bite" },
  { id: "salty-bite", label: "Salty Bite" },
];

export const menuItems: MenuItem[] = [
  // COFFEE
  { id: "c1", name: "Espresso", price: 17000, description: "Espresso murni 100% biji arabika pilihan, pekat dan kaya rasa.", category: "coffee", tag: "hot" },
  { id: "c2", name: "Black / White Coffee", price: 17000, description: "Kopi hitam sederhana, bersih dan penuh karakter.", category: "coffee" },
  { id: "c3", name: "Long Black / Americano", price: 18000, description: "Espresso double shot dengan air panas, ringan namun beraroma kuat. Tersedia hot & ice.", category: "coffee", tag: "hot/ice" },
  { id: "c4", name: "it's MAGIC", price: 24000, description: "Minuman kopi spesial dengan kejutan rasa yang tak terduga. Tersedia hot & ice.", category: "coffee", tag: "hot/ice" },
  { id: "c5", name: "Dirty Latte", price: 24000, description: "Espresso dituangkan di atas susu segar dingin, menciptakan lapisan rasa yang memukau.", category: "coffee", tag: "ice" },
  { id: "c6", name: "Latte", price: 22000, description: "Espresso lembut dengan steamed milk pilihan, creamy dan smooth. Tersedia hot & ice.", category: "coffee", tag: "hot/ice" },
  { id: "c7", name: "Cappuccino", price: 22000, description: "Espresso, steamed milk, dan foam susu yang tebal. Klasik dan melegakan.", category: "coffee", tag: "hot/ice" },
  { id: "c8", name: "Mochaccino", price: 24000, description: "Perpaduan espresso, cokelat, dan susu. Manis, pahit, sempurna.", category: "coffee", tag: "hot/ice" },
  { id: "c9", name: "Americano Queen Berry", price: 22000, description: "Americano dengan sentuhan berry segar, segar dan unik.", category: "coffee", tag: "ice" },
  { id: "c10", name: "Americano Sweet Lemon", price: 22000, description: "Americano dengan perasan lemon segar dan sedikit manisnya.", category: "coffee", tag: "ice" },
  { id: "c11", name: "Americano Nectar Mango", price: 22000, description: "Americano dengan sentuhan mangga manis tropis, segar dan berbeda.", category: "coffee", tag: "ice" },
  { id: "c12", name: "Americano Splash (with soda)", price: 22000, description: "Americano dengan tambahan soda, memberikan efek fizzy yang menyenangkan.", category: "coffee", tag: "ice" },
  { id: "c13", name: "Karin Latte", price: 24000, description: "Sweet latte spesial dengan rasa yang manis dan smooth.", category: "coffee", tag: "ice" },
  { id: "c14", name: "Nara Latte", price: 24000, description: "Latte istimewa dengan profil rasa yang kaya dan dalam.", category: "coffee", tag: "ice" },
  { id: "c15", name: "Con Hielo", price: 22000, description: "Espresso kental dituangkan di atas es batu murni, bold dan menyegarkan.", category: "coffee", tag: "ice" },
  { id: "c16", name: "Caramel Latte", price: 22000, description: "Latte manis dengan sirasa karamel yang lembut dan menggugah.", category: "coffee", tag: "ice" },
  { id: "c17", name: "Vanilla Latte", price: 22000, description: "Latte dengan aroma vanilla alami, hangat dan menenangkan.", category: "coffee", tag: "ice" },
  { id: "c18", name: "Hazelnut Latte", price: 22000, description: "Latte dengan sentuhan hazelnut yang kaya dan nuttу.", category: "coffee", tag: "ice" },
  { id: "c19", name: "BrownSu Latte", price: 22000, description: "Latte dengan brown sugar, karamel gelap yang natural dan tidak terlalu manis.", category: "coffee", tag: "ice" },
  { id: "c20", name: "Matcha Latte", price: 24000, description: "Matcha premium Jepang dengan susu segar, creamy dan sedikit earthy.", category: "coffee", tag: "ice" },
  { id: "c21", name: "Frozen Bear Espresso + Latte", price: 24000, description: "Kreasi spesial: es krim bertemu espresso dan latte dalam satu gelas yang menakjubkan.", category: "coffee", tag: "ice" },
  { id: "c22", name: "Gayo Highland", price: 18000, description: "Single origin arabika dari dataran tinggi Gayo, Aceh. Kompleks, floral, dan berkarakter.", category: "coffee", tag: "single origin" },
  { id: "c23", name: "Sunda Arum Manis", price: 22000, description: "Arabika Sunda dengan karakter fruity dan sedikit manis alami.", category: "coffee", tag: "single origin" },
  { id: "c24", name: "Exotic Bean", price: 22000, description: "Biji kopi eksotis edisi terbatas dengan rasa yang luar biasa.", category: "coffee", tag: "limited" },

  // TEA & WEDANG
  { id: "t1", name: "Iced Tea", price: 6000, description: "Teh hitam dingin segar, simpel dan melegakan.", category: "tea-wedang" },
  { id: "t2", name: "Iced Lychee Tea", price: 22000, description: "Teh hitam dingin dengan sirup leci, manis dan harum.", category: "tea-wedang" },
  { id: "t3", name: "Dinosaurus Iced Tea", price: 12000, description: "Teh manis dingin khas Awan Mbengi dengan sentuhan keunikan tersendiri.", category: "tea-wedang" },
  { id: "t4", name: "Lychee Tea (Teapot)", price: 22000, description: "Teh leci hangat disajikan dalam teapot, untuk menemanimu bersantai.", category: "tea-wedang", tag: "hot" },
  { id: "t5", name: "Tea in Teapot", price: 10000, description: "Teh hitam pilihan disajikan hangat dalam teapot tradisional.", category: "tea-wedang", tag: "hot" },
  { id: "t6", name: "Ginger Lime Lemongrass", price: 10000, description: "Wedang tradisional jahe, jeruk nipis, dan serai, hangat dan menyehatkan.", category: "tea-wedang", tag: "hot" },
  { id: "t7", name: "Lime Wedang", price: 10000, description: "Wedang jeruk nipis segar, hangat dan menyegarkan tenggorokan.", category: "tea-wedang", tag: "hot" },
  { id: "t8", name: "Wedang Uwuh", price: 10000, description: "Wedang rempah khas Jogja: jahe, kayu secang, cengkeh, dan pandan. Tradisional dan hangat.", category: "tea-wedang", tag: "hot" },
  { id: "t9", name: "Kopi Kampoeng", price: 12000, description: "Kopi kampung tubruk tradisional dengan gula aren, sederhana dan mendekatkan kenangan.", category: "tea-wedang", tag: "hot" },
  { id: "t10", name: "Vietnamese Coffee Drip", price: 17000, description: "Kopi drip ala Vietnam dengan susu kental manis, kaya dan creamy.", category: "tea-wedang", tag: "hot" },

  // NON COFFEE
  { id: "nc1", name: "Avocado Juice", price: 15000, description: "Jus alpukat segar dan creamy, kaya nutrisi dan mengenyangkan.", category: "non-coffee" },
  { id: "nc2", name: "Mango Juice", price: 14000, description: "Jus mangga segar dari buah pilihan, manis alami tropis.", category: "non-coffee" },
  { id: "nc3", name: "Strawberry Juice", price: 14000, description: "Jus stroberi segar dengan sedikit rasa asam yang menyegarkan.", category: "non-coffee" },
  { id: "nc4", name: "Fruit Juice", price: 15000, description: "Pilihan jus buah segar pilihan hari ini.", category: "non-coffee" },
  { id: "nc5", name: "Amidis Mineral Water 600ml", price: 6000, description: "Air mineral segar untuk menemani perjalanan malammu.", category: "non-coffee" },
  { id: "nc6", name: "Nestle Pure Life 600ml", price: 6000, description: "Air mineral premium untuk kesehatan.", category: "non-coffee" },
  { id: "nc7", name: "Mango Squash", price: 18000, description: "Minuman squash mangga yang segar dan fizzy.", category: "non-coffee" },
  { id: "nc8", name: "Lemon Squash", price: 18000, description: "Squash lemon segar dengan rasa asam manis yang menyegarkan.", category: "non-coffee" },
  { id: "nc9", name: "Lychee Squash", price: 18000, description: "Squash leci harum dan segar, sangat menyenangkan di malam hari.", category: "non-coffee" },
  { id: "nc10", name: "Chocolate Hot / Ice", price: 22000, description: "Cokelat hangat atau dingin yang creamy dan kaya rasa.", category: "non-coffee" },
  { id: "nc11", name: "Fresh Milk", price: 12000, description: "Susu segar pilihan, simpel dan menyehatkan.", category: "non-coffee" },

  // FOOD
  { id: "f1", name: "Ayam Goreng Sambal", price: 15000, description: "Ayam goreng renyah dengan sambal merah pedas khas Awan Mbengi. Tersedia 3 pilihan sambal: tomat, bawang, kacang.", category: "food" },
  { id: "f2", name: "Ayam Goreng Geprek", price: 15000, description: "Ayam goreng geprek pedas yang menggugah selera, disajikan dengan nasi dan sambal.", category: "food" },
  { id: "f3", name: "Ayam Goreng Laos Sambal", price: 17000, description: "Ayam goreng bumbu laos yang harum dan khas, dengan sambal pilihan.", category: "food" },
  { id: "f4", name: "Kulit Crispy Sambal", price: 12000, description: "Kulit ayam crispy renyah dengan sambal pedas, cocok untuk camilan malam.", category: "food" },
  { id: "f5", name: "Kulit Crispy Geprek", price: 12000, description: "Kulit ayam crispy yang digeprek dengan cabai segar, gurih dan pedas.", category: "food" },
  { id: "f6", name: "Sambal Balado", price: 10000, description: "Sambal balado merah pedas, pelengkap sempurna untuk menu apapun.", category: "food" },
  { id: "f7", name: "Telor Dadar Sambal", price: 10000, description: "Telur dadar rumahan yang sederhana namun nikmat, disajikan dengan sambal.", category: "food" },
  { id: "f8", name: "Telor Kecap Pontianak", price: 12000, description: "Telur masak kecap ala Pontianak, manis gurih dengan rasa yang khas.", category: "food" },
  { id: "f9", name: "Udang Goreng Sambal", price: 17000, description: "Udang segar goreng dengan sambal pedas, sajian laut yang lezat.", category: "food" },
  { id: "f10", name: "Udang Geprek", price: 17000, description: "Udang goreng yang digeprek dengan cabai segar, pedas dan nikmat.", category: "food" },
  { id: "f11", name: "Tempe & Tahu Goreng (isi 6 pcs)", price: 12000, description: "Tempe dan tahu goreng crispy, teman makan yang sempurna dan merakyat.", category: "food" },
  { id: "f12", name: "Tempe Orek 1 Porsi", price: 7000, description: "Tempe orek manis pedas khas rumahan, sederhana dan menggugah selera.", category: "food" },
  { id: "f13", name: "Keripik Kentang Pedas 1 Porsi", price: 7000, description: "Keripik kentang pedas renyah, camilan simpel untuk menemani malam.", category: "food" },
  { id: "f14", name: "Nasi Putih", price: 5000, description: "Nasi putih pulen hangat, pelengkap setia semua lauk.", category: "food" },
  { id: "f15", name: "Nasi Uduk AM 1 Porsi", price: 7000, description: "Nasi uduk khas Awan Mbengi, harum santan dan rempah. Menu baru!", category: "food", tag: "new" },
  { id: "f16", name: "Nasi Goreng Kampoeng", price: 22000, description: "Nasi goreng kampung dengan bumbu tradisional, penuh kenangan dan cita rasa rumah.", category: "food" },
  { id: "f17", name: "Nasi Goreng Baso Sapi", price: 22000, description: "Nasi goreng dengan bakso sapi pilihan, gurih dan mengenyangkan.", category: "food" },
  { id: "f18", name: "Chicken Cheese Rice Bowl", price: 20000, description: "Rice bowl ayam dengan topping keju leleh, perpaduan yang creamy dan lezat.", category: "food" },
  { id: "f19", name: "Indomie Rebus / Goreng + Telor", price: 14000, description: "Indomie rebus atau goreng dengan telur, comfort food sejati untuk malam panjang.", category: "food" },
  { id: "f20", name: "Shisha / Hookah", price: 50000, description: "Shisha pilihan rasa: two apple, blueberry, grape mint. Menemani obrolan panjang di malam hari.", category: "food", tag: "hookah" },

  // SWEET BITE
  { id: "sb1", name: "Brownish + Vanilla Ice Cream", price: 15000, description: "Brownies cokelat lembut dengan satu scoop vanilla ice cream, indulgence sempurna.", category: "sweet-bite" },
  { id: "sb2", name: "Sweet Croffle", price: 17000, description: "Croissant-waffle hangat dengan topping manis, tekstur crispy di luar lembut di dalam.", category: "sweet-bite" },
  { id: "sb3", name: "Croffle & Vanilla Ice Cream", price: 20000, description: "Croffle hangat disandingkan dengan vanilla ice cream, kombinasi kontras yang memanjakan.", category: "sweet-bite" },
  { id: "sb4", name: "Coco & Cheese Canai", price: 16000, description: "Roti canai dengan topping cokelat dan keju, manis gurih yang addictive.", category: "sweet-bite" },
  { id: "sb5", name: "Coco & Cheese Toast", price: 14000, description: "Toast roti dengan olesan cokelat dan keju, simpel dan nikmat.", category: "sweet-bite" },
  { id: "sb6", name: "Coco & Cheese Grilled Banana", price: 14000, description: "Pisang bakar dengan topping cokelat dan keju, klasik tak tertandingi.", category: "sweet-bite" },
  { id: "sb7", name: "Original Fried Banana (6 pcs)", price: 12000, description: "Pisang goreng original crispy, camilan tradisional yang selalu bikin rindu.", category: "sweet-bite" },

  // SALTY BITE
  { id: "sal1", name: "Potato Wedges", price: 17000, description: "Kentang wedges goreng crispy dengan bumbu gurih, sempurna untuk ngemil malam.", category: "salty-bite" },
  { id: "sal2", name: "French Fries", price: 15000, description: "Kentang goreng classic crispy golden, teman setia segala suasana.", category: "salty-bite" },
  { id: "sal3", name: "Mendoan (6 pcs)", price: 12000, description: "Tempe mendoan khas Banyumas, tipis, lembut, dan gurih. Pas dengan cabai rawit.", category: "salty-bite" },
  { id: "sal4", name: "Mac & Cheese", price: 14000, description: "Makaroni dengan saus keju creamy yang kaya, comfort food yang selalu memuaskan.", category: "salty-bite" },
  { id: "sal5", name: "Fried Otak-Otak", price: 14000, description: "Otak-otak ikan goreng, kenyal dan gurih dengan bumbu khas.", category: "salty-bite" },
];
