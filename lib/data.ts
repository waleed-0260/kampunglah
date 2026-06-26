import type { MenuItem, DishItem, GalleryItem } from "@/types";

export const menuItems: MenuItem[] = [
  // ULAM / Appetisers
  {
    id: "ulam-1",
    name: "Ulam Raja",
    description:
      "Wild herb leaves served raw with house-made sambal belacan and a small bowl of budu for dipping. Eat with your fingers.",
    price: 18,
    category: "ulam",
  },
  {
    id: "ulam-2",
    name: "Kerabu Mangga",
    description:
      "Green mango salad tossed with dried shrimp, toasted coconut, fresh herbs, and a bright chilli-lime dressing.",
    price: 18,
    category: "ulam",
  },
  {
    id: "ulam-3",
    name: "Keropok Lekor",
    description:
      "Chewy Terengganu fish crackers, freshly fried until golden. Served with sweet chilli and a side of cili padi for the brave.",
    price: 15,
    category: "ulam",
  },
  {
    id: "ulam-4",
    name: "Kerabu Perut",
    description:
      "Spiced honeycomb tripe salad with toasted coconut, lime leaf, and a wallop of fresh chilli. An East Coast classic.",
    price: 22,
    category: "ulam",
    isSignature: true,
  },
  {
    id: "ulam-5",
    name: "Acar Timun",
    description:
      "Pickled cucumber, carrot, and shallots with turmeric, mustard seed, and a touch of sesame. Refreshing and sharp.",
    price: 14,
    category: "ulam",
  },
  // MAINS
  {
    id: "mains-1",
    name: "Masak Lemak Cili Api Daging Salai",
    description:
      "Smoky salted beef in a golden turmeric-coconut gravy, fierce with bird's eye chilli. The signature dish of Negeri Sembilan — there is no substitute.",
    price: 38,
    category: "mains",
    isSignature: true,
  },
  {
    id: "mains-2",
    name: "Rendang Tok",
    description:
      "Slow-cooked dry beef rendang, deep with spice and toasted kerisik. The way grandmothers in Perak used to make it — low heat, long hours, no shortcuts.",
    price: 35,
    category: "mains",
    isSignature: true,
  },
  {
    id: "mains-3",
    name: "Gulai Kawah",
    description:
      "Beef and offal simmered in a large wok of richly spiced broth with galangal and turmeric leaf. Festive food, eaten every day here.",
    price: 30,
    category: "mains",
  },
  {
    id: "mains-4",
    name: "Kari Ayam Kampung",
    description:
      "Free-range kampung chicken in a thin, aromatic village-style curry with potatoes, fresh curry leaf, and a heavy hand of dried chilli.",
    price: 28,
    category: "mains",
  },
  {
    id: "mains-5",
    name: "Ayam Goreng Berempah",
    description:
      "Kampung chicken marinated overnight in a whole-spice paste — coriander, cumin, lemongrass, galangal — then fried until the skin crackles gold.",
    price: 25,
    category: "mains",
    isSignature: true,
  },
  {
    id: "mains-6",
    name: "Daging Goreng Kunyit",
    description:
      "Thin-sliced beef pan-fried with fresh turmeric, ginger, and a handful of curry leaf until caramelised and fragrant.",
    price: 32,
    category: "mains",
  },
  // SEAFOOD
  {
    id: "seafood-1",
    name: "Patin Masak Tempoyak",
    description:
      "River catfish simmered in fermented durian with chilli and turmeric. Funky, rich, and deeply Malay — if you have never tried tempoyak, this is where you start.",
    price: 45,
    category: "seafood",
    isSignature: true,
  },
  {
    id: "seafood-2",
    name: "Ikan Bakar Sambal",
    description:
      "Whole fish grilled over charcoal and basted generously with house sambal, wrapped in banana leaf. Ask what fish is fresh today.",
    price: 38,
    category: "seafood",
  },
  {
    id: "seafood-3",
    name: "Udang Petai Sambal",
    description:
      "Fat fresh prawns wok-tossed with stinky petai beans in a blistering dry sambal. The kind of dish that makes you order another plate of rice.",
    price: 42,
    category: "seafood",
    isSignature: true,
  },
  {
    id: "seafood-4",
    name: "Siput Sedut Masak Lemak",
    description:
      "Mud creeper snails cooked in a light coconut-turmeric gravy with lemongrass. Requires patience and a toothpick — worth both.",
    price: 32,
    category: "seafood",
  },
  {
    id: "seafood-5",
    name: "Sotong Goreng Berlada",
    description:
      "Fresh squid stir-fried with dried chilli paste, onion, and a squeeze of lime. Quick, smoky, and eaten fast.",
    price: 35,
    category: "seafood",
  },
  // RICE & NOODLES
  {
    id: "rice-1",
    name: "Nasi Lemak Kampung",
    description:
      "Fragrant coconut rice wrapped in banana leaf with crispy anchovies, roasted peanuts, half an egg, cucumber, and our slow-cooked house sambal.",
    price: 18,
    category: "rice-noodles",
    isSignature: true,
  },
  {
    id: "rice-2",
    name: "Lontong",
    description:
      "Compressed rice cakes bathed in a rich vegetable lodeh curry with long beans, tempeh, and hard-boiled egg. The Sunday morning dish of Johor and Negeri Sembilan.",
    price: 20,
    category: "rice-noodles",
  },
  {
    id: "rice-3",
    name: "Mee Bandung Muar",
    description:
      "Yellow noodles in a thick, sweet-savoury prawn broth, topped with egg, boiled prawn, and a scattering of fried shallots.",
    price: 22,
    category: "rice-noodles",
  },
  {
    id: "rice-4",
    name: "Nasi Dagang",
    description:
      "Terengganu glutinous rice steamed in coconut milk with fenugreek, served with tuna curry and pickled vegetable. East Coast breakfast, all day here.",
    price: 22,
    category: "rice-noodles",
    isSignature: true,
  },
  // DRINKS
  {
    id: "drinks-1",
    name: "Bandung Cincau",
    description:
      "Rose syrup and evaporated milk over grass jelly and ice. Pink, sweet, and very Malay.",
    price: 8,
    category: "drinks",
  },
  {
    id: "drinks-2",
    name: "Air Tebu",
    description:
      "Cold-pressed sugarcane juice with a squeeze of calamansi lime. Order two.",
    price: 7,
    category: "drinks",
  },
  {
    id: "drinks-3",
    name: "Sirap Limau",
    description:
      "House rose cordial with fresh calamansi lime, crushed ice, and a pinch of salt.",
    price: 7,
    category: "drinks",
  },
  {
    id: "drinks-4",
    name: "Teh Tarik",
    description:
      "Pulled milk tea, done the proper way — frothy, strong, and sweet enough to mean it.",
    price: 6,
    category: "drinks",
  },
  {
    id: "drinks-5",
    name: "Kopi O",
    description:
      "Black kampung coffee, roasted dark and brewed thick. No milk, no apology.",
    price: 6,
    category: "drinks",
  },
  {
    id: "drinks-6",
    name: "Air Kelapa Muda",
    description:
      "Fresh young coconut water served straight from the coconut, slightly chilled.",
    price: 12,
    category: "drinks",
  },
  // DESSERTS
  {
    id: "desserts-1",
    name: "Pengat Pisang",
    description:
      "Ripe bananas simmered slowly in coconut milk with palm sugar and a pandan leaf. Warm, comforting, and unhurried.",
    price: 12,
    category: "desserts",
  },
  {
    id: "desserts-2",
    name: "Sago Gula Melaka",
    description:
      "Steamed sago pearls chilled and unmoulded, with a slow river of aged Melaka palm sugar and cold thick coconut cream poured at the table.",
    price: 12,
    category: "desserts",
    isSignature: true,
  },
  {
    id: "desserts-3",
    name: "Cendol Kampung",
    description:
      "Hand-pressed pandan rice-flour noodles in rich coconut milk over shaved ice, with red beans and a generous pour of dark palm sugar.",
    price: 10,
    category: "desserts",
    isSignature: true,
  },
  {
    id: "desserts-4",
    name: "Pulut Hitam",
    description:
      "Black glutinous rice porridge, slowly stirred until it thickens, served warm with a ladle of cold coconut cream.",
    price: 12,
    category: "desserts",
  },
];

export const menuCategoryLabels: Record<string, string> = {
  ulam: "Ulam & Starters",
  mains: "Mains",
  seafood: "Seafood",
  "rice-noodles": "Rice & Noodles",
  drinks: "Drinks",
  desserts: "Desserts",
};

export const signatureDishes: DishItem[] = [
  {
    id: "sig-1",
    name: "Masak Lemak Cili Api",
    malay: "Daging Salai",
    description:
      "Smoky salted beef in a fiery golden turmeric gravy. This is the soul of Negeri Sembilan — coconut milk tempered by bird's eye chilli, finished with beef that's been salted and dried the old way.",
    imageSrc: "/images/dish-masak-lemak.svg",
    imageAlt:
      "Masak Lemak Cili Api Daging Salai — golden coconut curry with smoky dried beef",
  },
  {
    id: "sig-2",
    name: "Patin Masak Tempoyak",
    malay: "",
    description:
      "River catfish poached in fermented durian. Funky, rich, and unforgettable. If you've never tried tempoyak, this is where you start — the sourness of the durian, the sweetness of the fish.",
    imageSrc: "/images/dish-patin-tempoyak.svg",
    imageAlt: "Patin Masak Tempoyak — river catfish in fermented durian gravy",
  },
  {
    id: "sig-3",
    name: "Ayam Goreng Berempah",
    malay: "",
    description:
      "Kampung chicken, marinated overnight in a pound of whole spice, fried until the skin crackles and the inside stays juicy. Eaten with rice, sambal, and nothing more needed.",
    imageSrc: "/images/dish-ayam-goreng.svg",
    imageAlt: "Ayam Goreng Berempah — whole-spice fried kampung chicken",
  },
  {
    id: "sig-4",
    name: "Udang Petai Sambal",
    malay: "",
    description:
      "Fresh prawns, stinky beans, blistering sambal. The holy trinity. The kind of dish that makes you order another plate of rice. Petai is an acquired taste — this dish is why people acquire it.",
    imageSrc: "/images/dish-petai-sambal.svg",
    imageAlt: "Udang Petai Sambal — prawns with stink beans in sambal",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/placeholder.svg",
    alt: "Kampunglah exterior — restored timber Malay kampung house facade",
    category: "exterior",
    width: 800,
    height: 1000,
  },
  {
    id: "g2",
    src: "/images/placeholder.svg",
    alt: "Main dining hall with rattan chairs and timber beam ceiling",
    category: "interior",
    width: 800,
    height: 600,
  },
  {
    id: "g3",
    src: "/images/placeholder.svg",
    alt: "Full hidang spread on the long communal table",
    category: "food",
    width: 800,
    height: 533,
  },
  {
    id: "g4",
    src: "/images/placeholder.svg",
    alt: "Masak Lemak Cili Api Daging Salai in a clay pot",
    category: "food",
    width: 800,
    height: 800,
  },
  {
    id: "g5",
    src: "/images/placeholder.svg",
    alt: "Louvred tebar layar windows — warm light through timber slats",
    category: "interior",
    width: 800,
    height: 1067,
  },
  {
    id: "g6",
    src: "/images/placeholder.svg",
    alt: "Ayam Goreng Berempah on a banana leaf with sambal",
    category: "food",
    width: 800,
    height: 600,
  },
  {
    id: "g7",
    src: "/images/placeholder.svg",
    alt: "Veranda seating area with hanging lanterns at dusk",
    category: "exterior",
    width: 800,
    height: 600,
  },
  {
    id: "g8",
    src: "/images/placeholder.svg",
    alt: "Vintage brass trays and enamel cups on the dresser",
    category: "interior",
    width: 800,
    height: 1000,
  },
  {
    id: "g9",
    src: "/images/placeholder.svg",
    alt: "Cendol Kampung — shaved ice with palm sugar and coconut milk",
    category: "food",
    width: 800,
    height: 600,
  },
  {
    id: "g10",
    src: "/images/placeholder.svg",
    alt: "Private dining room with tikar woven mat on the floor",
    category: "interior",
    width: 800,
    height: 600,
  },
  {
    id: "g11",
    src: "/images/placeholder.svg",
    alt: "Patin Masak Tempoyak simmering in a claypot",
    category: "food",
    width: 800,
    height: 800,
  },
  {
    id: "g12",
    src: "/images/placeholder.svg",
    alt: "The garden at dusk — banana palms and flickering oil lamps",
    category: "exterior",
    width: 800,
    height: 600,
  },
];
