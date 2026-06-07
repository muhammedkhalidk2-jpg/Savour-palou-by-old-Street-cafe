import { Dish, Testimonial, GalleryItem } from './types';

export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1600',
    title: 'Savour Palou by Old Street Cafe',
    heading: 'Authentic Taste, Unforgettable Experience',
    subheading: 'Indulge in Lahore\'s legendary aromatic pulao, crispy shami kababs, and fine coffee traditions, brought directly to the heart of Vehari.'
  },
  {
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1600',
    title: 'The Art of Slow Cooking',
    heading: 'Cooked to Perfection, Served with Passion',
    subheading: 'Our master chefs use aged basmati rice simmered in slow-braised double-strength bone broth to capture the ultimate rich aroma.'
  },
  {
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600',
    title: 'Lahore - Multan Road Destination',
    heading: 'Where Heritage Meets Contemporary Cafe Culture',
    subheading: 'A luxurious family-friendly dining oasis perfect for travelers and local food connoisseurs on the Multan Road corridor.'
  }
];

export const SPECIAL_DISHES: Dish[] = [
  {
    id: 'dish-1',
    name: 'Savour Special Chicken Pulao Platter',
    category: 'pulao',
    price: 'Rs. 480',
    description: 'Our legendary custom-spiced basmati pulao cooked in slow-simmered chicken broth. Served with a tender quarter chicken piece, a golden crisp shami kabab, refreshing signature mint raita, and premium garden-fresh salad.',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    spicyLevel: 2,
    tags: ['Signature', 'Best Seller', 'Traditional']
  },
  {
    id: 'dish-2',
    name: 'Royal Beef Shahi Pulao',
    category: 'pulao',
    price: 'Rs. 590',
    description: 'Premium short-grain basmati slowly prepared in rich, gelatinous marrow broth, layered with slow-stewed melt-in-your-mouth beef pieces, aromatic brown cardamom, and caramelized ginger-garlic confit.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    spicyLevel: 2,
    tags: ['Royal Choice', 'High Protein']
  },
  {
    id: 'dish-3',
    name: 'Old Street Cafe Special Platter',
    category: 'grill-sides',
    price: 'Rs. 1,150',
    description: 'The ultimate royal feast: premium chicken steam roast marinated in rich Lahore yogurt and stone-ground spices, served beside a portion of classic spiced pulao, two crispy shami kababs, and cold citrus mocktails.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    tags: ['Feast', 'Chef Recommended']
  },
  {
    id: 'dish-4',
    name: 'Hand-Crafted Egg-Coated Shami Kabab Duo',
    category: 'grill-sides',
    price: 'Rs. 160',
    description: 'Two pieces of traditional skillet-fried shami kababs. Made with double-minced lean beef, yellow split chickpeas, whole star anise, cardamoms, and cilantro, blanketed in a light golden lace egg coating.',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    spicyLevel: 1,
    tags: ['Crispy Track', 'Traditional Side']
  },
  {
    id: 'dish-5',
    name: 'Signature Beaten Espresso Coffee',
    category: 'bakery-cafe',
    price: 'Rs. 280',
    description: 'The cafe\'s masterpiece: hand-beaten, creamy, frosted espresso coffee with dairy rich whole milk, dusted with premium dark cocoa powder and topped with caramelized hazelnut syrup.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    tags: ['Aromatic Cafe', 'Creamy Frost']
  },
  {
    id: 'dish-6',
    name: 'Saffron Pistachio Matka Kheer',
    category: 'bakery-cafe',
    price: 'Rs. 220',
    description: 'Thick, slow-boiled milk cream custard cooked with fine-ground rice, heavy green-cardamom essence, and pure Kashmiri saffron. Served chilled in traditional earthen clay pots topped with crushed premium pistachios.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    tags: ['Chilled Sweet', 'Claypot Royal']
  },
  {
    id: 'dish-7',
    name: 'Old Street Mint Margarita',
    category: 'drinks',
    price: 'Rs. 240',
    description: 'A deeply refreshing sparkling mocktail of finely crushed fresh peppermint leaves, tangy Key lime juice, mineral sea salt crystals, and sweet cane syrup, blended over mountain ice crystals and soda.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    tags: ['Very Cold', 'Refresher']
  },
  {
    id: 'dish-8',
    name: 'Premium Kashmiri Pink Tea',
    category: 'drinks',
    price: 'Rs. 180',
    description: 'Authentic royal salted-sweet pink tea brewed with green tea leaves, star anise, sea-breeze soda, and double-condensed milk, heavily garnished with hand-slivered almonds and pistachios.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
    isPopular: false,
    tags: ['Warm Spiciness', 'Elegant Sip']
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'why-1',
    title: 'Fresh & Golden Ingredients',
    description: 'We source locally aged Sella basmati rice and farm-fresh poultry, delivering absolute purity in every single grain and bite.',
    icon: 'Leaf'
  },
  {
    id: 'why-2',
    title: 'Premium Royal Quality',
    description: 'Our kitchens adhere to strict culinary procedures, maintaining exact broth ratios and hand-pounded home-style spice mixes.',
    icon: 'Award'
  },
  {
    id: 'why-3',
    title: 'Family Friendly Ambiance',
    description: 'A cozy, safe, luxurious dining hall with soft, gold-lit seating, separate family enclosures, and absolute roadside tranquility.',
    icon: 'Users'
  },
  {
    id: 'why-4',
    title: 'Swift Highway Service',
    description: 'Located directly on the Multan Road corridor, we specialize in lightning-fast service for hungry travelers without compromising taste.',
    icon: 'Sparkles'
  },
  {
    id: 'why-5',
    title: 'Traditional Lahore Legacy',
    description: 'Our recipe represents old Lahore streets — fine aromatic stock infusion, crispy crispy kababs, and signature thick mint raita.',
    icon: 'HeartHandshake'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Our Signature Platter Prep',
    category: 'Kitchen Art',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-2',
    title: 'Aromatic Pulao Grains close-up',
    category: 'Signature Dish',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-3',
    title: 'The Premium Dining Room',
    category: 'Ambiance',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-4',
    title: 'Ice Cold Mint Margarita Sparkle',
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-5',
    title: 'Premium Steaming Coffee Pour',
    category: 'Cafe',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'gal-6',
    title: 'Traditional Sweet Toppings',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Muhammad Khalid',
    role: 'Traveler from Lahore',
    rating: 5,
    comment: 'The absolute best food station on Lahore-Multan Road! The Savour Pulao is so fragrant, moist, and perfectly portioned. The Shami Kabab was delightfully crispy on the outside and super rich inside. Old Street Cafe has set an international benchmark in Vehari!',
    date: '3 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'test-2',
    name: 'Ayesha Siddique',
    role: 'Vehari Resident / Food Blogger',
    rating: 5,
    comment: 'Finally a upscale, high-society style dining experience with gorgeous lighting in Vehari! We hosted a family dinner; their reservation was seamless, the kids loved the fast service, and the Mint Margarita is to die for. 10/10 recommendation!',
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'test-3',
    name: 'Yasir Naveed',
    role: 'Highway Corporate Traveler',
    rating: 5,
    comment: 'The luxury interior caught my eye while traveling back to Lahore from Multan. Stopped by and was mesmerized. Excellent hand-beaten hazelnut coffee and authentic pulao. This is highly sanitized, super sophisticated, and staff behaves like a 5-star hotel.',
    date: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  }
];
