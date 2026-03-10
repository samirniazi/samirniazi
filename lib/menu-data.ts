export type DietaryLabel = "GF" | "V" | "VG" | "Spicy"

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number | string
  calories?: number
  image?: string
  featured?: boolean
  dietary?: DietaryLabel[]
}

export interface MenuCategory {
  id: string
  name: string
  description?: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    description: "Begin your meal with our authentic Afghan appetizers",
    items: [
      {
        id: "bolani",
        name: "Bolani",
        description: "Thin fried pastry filled with potatoes, fresh herbs, and spices served with homemade yogurt",
        price: 11.95,
        featured: true,
        dietary: ["V"],
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80"
      },
      {
        id: "mantu",
        name: "Mantu",
        description: "Afghan style dumplings filled with ground beef, onions, and savory seasonings, garnished with our homemade mint yogurt and meat sauce (6 pcs)",
        price: 8.95,
        featured: true,
      },
      {
        id: "samosa",
        name: "Samosa",
        description: "Crispy, golden pastries filled with spiced potatoes, peas, and herbs, served with mint-cilantro chutney (3 pcs)",
        price: 5.95,
        dietary: ["V"],
      },
      {
        id: "dolmas",
        name: "Dolmas",
        description: "Grape leaves stuffed with rice and herbs, served cold on lettuce with a cool cucumber dip (6 pcs)",
        price: 6.95,
        dietary: ["V", "GF"],
      },
      {
        id: "hummus",
        name: "Hummus",
        description: "Creamy blend of chickpeas, tahini, lemon, and garlic, served with warm pita",
        price: 8.95,
        dietary: ["V", "VG"],
      },
      {
        id: "mast-o-khiyar",
        name: "Mast o Khiyar",
        description: "A refreshing dip of homemade yogurt, cucumber, and mint, served with warm pita",
        price: 6.95,
        dietary: ["V", "GF"],
      },
      {
        id: "kabob-tacos",
        name: "Kabob Tacos",
        description: "Choice of chopped beef or chicken kabob, topped with onion and cilantro, served on a flour tortilla (3 tacos)",
        price: 12.95,
      },
    ]
  },
  {
    id: "traditional-entrees",
    name: "Traditional Entrees",
    description: "Authentic Afghan dishes passed down through generations",
    items: [
      {
        id: "qabuli-pallow",
        name: "Qabuli Pallow",
        description: "Afghanistan's signature dish featuring tender lamb shank beneath aromatic basmati rice, slow-cooked with caramelized carrots, plump raisins, and warm spices",
        price: 19.95,
        featured: true,
        dietary: ["GF"],
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80"
      },
      {
        id: "chicken-korma",
        name: "Chicken Korma",
        description: "Tender chicken simmered in a rich spiced tomato and onion sauce, infused with garlic, split peas, and warm Afghan spices, served over white basmati rice",
        price: "Market Price",
        dietary: ["GF"],
      },
      {
        id: "kofta-challow",
        name: "Kofta Challow",
        description: "Savory Afghan meatballs made with ground beef and onions, simmered in a tomato paste sauce and served over white basmati rice",
        price: 16.95,
        dietary: ["GF"],
      },
    ]
  },
  {
    id: "kabobs",
    name: "Kabobs",
    description: "All kabobs are charbroiled. Served with choice of basmati rice or side salad, and Afghan naan. Upgrade to Qabuli (raisins and carrots) for an additional $2.95.",
    items: [
      {
        id: "chicken-kabob",
        name: "Chicken Kabob",
        description: "Marinated tender chicken breast kabob with special spices (1 skewer)",
        price: 16.95,
        dietary: ["GF"],
      },
      {
        id: "shami-kabob",
        name: "Shami Kabob",
        description: "Ground beef mixed with onion, cilantro, bell pepper, and traditional spices (2 skewers)",
        price: 17.95,
        featured: true,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80"
      },
      {
        id: "beef-tikka-kabob",
        name: "Beef Tikka Kabob",
        description: "Cubed beef marinated with garlic and traditional spices (2 skewers)",
        price: 18.95,
        dietary: ["GF"],
      },
      {
        id: "lamb-chops",
        name: "Lamb Chops",
        description: "Savory and tender lamb chops marinated in yogurt garlic sauce and traditional spices",
        price: "19.95–23.95",
        dietary: ["GF"],
      },
      {
        id: "shish-kabob",
        name: "Shish Kabob",
        description: "Tender cubed lamb marinated with garlic and traditional spices (2 skewers)",
        price: 19.95,
        dietary: ["GF"],
      },
      {
        id: "chapli-kabob",
        name: "Chapli Kabob",
        description: "Juicy spiced ground beef patties infused with crushed pomegranate seeds, garlic, coriander, and chili, pan-fried to perfection (2 patties)",
        price: 16.95,
        dietary: ["Spicy"],
      },
      {
        id: "shrimp-kabob",
        name: "Shrimp Kabob",
        description: "Shrimp marinated with garlic and traditional spices, served with a side of zesty Cajun sauce",
        price: 19.95,
        dietary: ["GF"],
      },
      {
        id: "vegetarian-kabob",
        name: "Vegetarian Kabob",
        description: "Marinated mushrooms, zucchini, bell pepper, tomatoes, and onions",
        price: 14.95,
        dietary: ["V", "VG", "GF"],
      },
      {
        id: "combo-2",
        name: "Combo 2",
        description: "Choice of any two meats, served on two skewers",
        price: 21.95,
      },
      {
        id: "combo-3",
        name: "Combo 3",
        description: "Choice of any three meats, served on three skewers",
        price: 31.95,
      },
    ]
  },
  {
    id: "soup-salad",
    name: "Soup & Salad",
    description: "Fresh greens and wholesome soups",
    items: [
      {
        id: "shepherd-salad",
        name: "Shepherd Salad",
        description: "Chopped tomatoes, red onions, cucumbers, cilantro, and house dressing",
        price: 7.95,
        dietary: ["V", "VG", "GF"],
      },
      {
        id: "greek-salad",
        name: "Greek Salad",
        description: "Cucumber, cherry tomatoes, red onions, and olives on a bed of spring greens with feta cheese, served with Italian dressing",
        price: 9.95,
        dietary: ["V", "GF"],
      },
      {
        id: "house-salad",
        name: "House Salad",
        description: "Lettuce, tomatoes, cucumbers, and carrots, topped with croutons and served with ranch dressing",
        price: 7.95,
        dietary: ["V"],
      },
      {
        id: "soup-cup",
        name: "Soup of the Day (Cup)",
        description: "Ask your server about today's fresh-made soup",
        price: 5.95,
      },
      {
        id: "soup-bowl",
        name: "Soup of the Day (Bowl)",
        description: "Ask your server about today's fresh-made soup",
        price: 8.95,
      },
    ]
  },
  {
    id: "vegetarian-entrees",
    name: "Vegetarian Entrees",
    description: "Hearty vegetarian dishes full of flavor",
    items: [
      {
        id: "borani-banjan",
        name: "Borani Banjan",
        description: "Lightly fried sliced eggplant made with tomatoes and garlic sauce, garnished with homemade mint yogurt",
        price: 13.95,
        dietary: ["V", "GF"],
        featured: true,
        image: "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?w=800&q=80"
      },
    ]
  },
  {
    id: "gyros",
    name: "Gyros",
    description: "Warm pita bread filled with your choice of protein, house yogurt sauce, onions, tomatoes, and optional cilantro. All gyros are served with a small side salad.",
    items: [
      {
        id: "gyro",
        name: "Gyros",
        description: "Choice of beef and lamb, chicken, or Shami Kabob",
        price: 14.95,
      },
    ]
  },
]

export const featuredItems = menuCategories
  .flatMap(cat => cat.items)
  .filter(item => item.featured)

export const chefPicks = [
  menuCategories.find(c => c.id === "traditional-entrees")?.items.find(i => i.id === "qabuli-pallow"),
  menuCategories.find(c => c.id === "starters")?.items.find(i => i.id === "bolani"),
  menuCategories.find(c => c.id === "kabobs")?.items.find(i => i.id === "shami-kabob"),
].filter(Boolean) as MenuItem[]
