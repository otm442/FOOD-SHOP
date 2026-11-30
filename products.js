// ==========================================
// EDIT YOUR STORE SETTINGS & DAILY MENU HERE
// ==========================================

const STORE_CONFIG = {
  storeName: "Dean's Bites & Drinks",
  whatsappNumber: "wa.me/+233596619841", // Replace with your WhatsApp number (include 233, no + sign)
  currency: "GH₵",
  deliveryNote: "Fast delivery around campus & hostels!"
};

// To add a new item, copy one block { ... }, paste it, and edit the details.
// Set inStock: false to mark an item as "Sold Out" without deleting it.
const MENU_ITEMS = [
  {
    id: 1,
    name: "Jollof Rice & Grilled Chicken",
    category: "Meals",
    price: 45,
    description: "Spicy party jollof served with seasoned grilled chicken & shito.",
    image: "https://unsplash.com",
    inStock: true
  },
  {
    id: 2,
    name: "Loaded Shawarma Wrap",
    category: "Snacks",
    price: 35,
    description: "Tender chicken strips, sausages, veggies & creamy garlic sauce.",
    image: "https://unsplash.com",
    inStock: true
  },
  {
    id: 3,
    name: "Chilled Sobolo (500ml)",
    category: "Drinks",
    price: 12,
    description: "Refreshing hibiscus drink infused with pineapple, ginger & cloves.",
    image: "https://unsplash.com",
    inStock: true
  },
  {
    id: 4,
    name: "Meat Pie (2 Pieces)",
    category: "Snacks",
    price: 20,
    description: "Flaky golden pastry filled with spiced minced beef and potatoes.",
    image: "https://unsplash.com",
    inStock: false
  }
];
