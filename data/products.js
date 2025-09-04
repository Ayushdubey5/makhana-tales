export const CATEGORIES = [
  { id: "playground", name: "Playground Wala" },
  { id: "movie", name: "Movie Wala" },
  { id: "picnic", name: "Picnic Wala" },
  { id: "festival", name: "Festival Wala" },
  { id: "gym", name: "Gym Wala" },
  { id: "morning", name: "Morning Wala" },
  { id: "office", name: "Office Wala" },
  { id: "school", name: "School Wala" },
]

export const products = [
  {
    id: "playground-wala-munch",
    name: "Playground Wala Munch",
    price: 149,
    img: "/images/poster-playground.png",
    category: "playground",
    tagline: "Munch for every run and fun.",
    description:
      "Lightly salted, roasted makhana perfect for after-school or park-time snacking. Clean ingredients and a crisp pop.",
  },
  {
    id: "movie-wala-crunch",
    name: "Movie Wala Crunch",
    price: 169,
    img: "/images/poster-movie.png",
    category: "movie",
    tagline: "Your couch, our crunch.",
    description: "Buttery-peppery flavor with cinematic crunch. A better alternative to greasy popcorn.",
  },
  {
    id: "picnic-wala-brunch",
    name: "Picnic Wala Brunch",
    price: 179,
    img: "/images/poster-picnic.png",
    category: "picnic",
    tagline: "Pack, picnic, pop.",
    description: "Picnic-ready bowlfuls with a mildly sweet cocoa finish that kids adore.",
  },
  {
    id: "festival-wala-crunch",
    name: "Festival Wala Crunch",
    price: 199,
    img: "/images/poster-festival.png",
    category: "festival",
    tagline: "Celebrate with a wholesome crunch.",
    description: "Festive spice blend with a hint of cardamom. Light, joyful, and giftable.",
  },
  {
    id: "gym-wala-punch",
    name: "Gym Wala Punch",
    price: 189,
    img: "/images/poster-gym.png",
    category: "gym",
    tagline: "Protein-friendly, guilt-free.",
    description: "High-fiber savoury kick for post-workout fuel without the junk.",
  },
  {
    id: "morning-wala-munch",
    name: "Morning Wala Munch",
    price: 159,
    img: "/images/poster-morning.png",
    category: "morning",
    tagline: "A crisp start to your day.",
    description: "Bright, pepper-lime notes to pair with chai or coffee at sunrise.",
  },
  {
    id: "office-wala-brunch",
    name: "Office Wala Brunch",
    price: 179,
    img: "/images/poster-office.png",
    category: "office",
    tagline: "Desk-friendly and delightful.",
    description: "Subtle masala and clean crunch to keep meetings focused and cravings away.",
  },
  {
    id: "school-wala-lunch",
    name: "School Wala Lunch",
    price: 149,
    img: "/images/poster-school.png",
    category: "school",
    tagline: "Tiffin-time favourite.",
    description: "Mild seasoning and light texture for happy lunch breaks and zero crumbs.",
  },
]

export function findProduct(slug) {
  return products.find((p) => p.id === slug)
}
