// ReUseHub Mock Data

export const CATEGORIES = [
  {
    id: 'books',
    name: 'Books',
    icon: 'BookOpen',
    count: '140+ items',
    description: 'Textbooks, reference guides, exam prep, & novels',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
  },
  {
    id: 'calculators',
    name: 'Calculators',
    icon: 'Calculator',
    count: '45+ items',
    description: 'Scientific, graphing & financial calculators',
    color: 'bg-teal-50 text-teal-600 border-teal-200'
  },
  {
    id: 'electronics',
    name: 'Electronics',
    icon: 'Cpu',
    count: '85+ items',
    description: 'Arduino kits, monitors, cables, headphones & chargers',
    color: 'bg-cyan-50 text-cyan-600 border-cyan-200'
  },
  {
    id: 'lab-equipment',
    name: 'Lab Equipment',
    icon: 'FlaskConical',
    count: '60+ items',
    description: 'Lab coats, safety goggles, glassware & tools',
    color: 'bg-green-50 text-green-600 border-green-200'
  },
  {
    id: 'bags',
    name: 'Bags',
    icon: 'ShoppingBag',
    count: '35+ items',
    description: 'Backpacks, laptop sleeves & tote bags',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'clothing',
    name: 'Clothing',
    icon: 'Shirt',
    count: '50+ items',
    description: 'Campus merch, winter jackets, hoodies & formals',
    color: 'bg-lime-50 text-lime-700 border-lime-200'
  },
  {
    id: 'furniture',
    name: 'Furniture',
    icon: 'Armchair',
    count: '25+ items',
    description: 'Dorm chairs, desk lamps, study tables & organizers',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
  },
  {
    id: 'other',
    name: 'Other',
    icon: 'Layers',
    count: '70+ items',
    description: 'Sports gear, musical instruments & dorm accessories',
    color: 'bg-teal-50 text-teal-700 border-teal-200'
  }
];

export const MOCK_ITEMS = [
  {
    id: 'item-1',
    title: 'Database System Concepts (7th Edition)',
    category: 'Books',
    categoryId: 'books',
    condition: 'Like New',
    price: 18,
    transactionType: 'exchange', // 'sell', 'donate', 'exchange'
    exchangeTarget: 'Python Programming / Data Structures Book',
    seller: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      major: 'Computer Science, Jr.',
      verifiedCampus: true,
      rating: 4.9,
      responseRate: '15 mins'
    },
    location: 'Engineering Building Lobby / Library',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
    description: 'Silberschatz Database Systems textbook. No missing pages, very minor pencil highlighting in Chapter 3. Perfect condition for CS301 course.',
    postedDate: '2 hours ago',
    views: 42,
    featured: true
  },
  {
    id: 'item-2',
    title: 'Casio FX-991EX ClassWiz Scientific Calculator',
    category: 'Calculators',
    categoryId: 'calculators',
    condition: 'Good',
    price: 15,
    transactionType: 'sell',
    exchangeTarget: null,
    seller: {
      name: 'Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      major: 'Mechanical Engineering, Sr.',
      verifiedCampus: true,
      rating: 5.0,
      responseRate: '5 mins'
    },
    location: 'Student Union North',
    image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80',
    description: 'High-resolution display scientific calculator with 552 functions. Solar powered, includes protective hard case. Works perfectly.',
    postedDate: 'Yesterday',
    views: 89,
    featured: true
  },
  {
    id: 'item-3',
    title: 'Arduino Uno Ultimate Starter Kit with Sensors',
    category: 'Electronics',
    categoryId: 'electronics',
    condition: 'Like New',
    price: 25,
    transactionType: 'exchange',
    exchangeTarget: 'Raspberry Pi 3/4 or Mechanical Keyboard',
    seller: {
      name: 'Marcus Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      major: 'Electrical Engineering, Soph.',
      verifiedCampus: true,
      rating: 4.8,
      responseRate: '30 mins'
    },
    location: 'Maker Space / Science Hall',
    image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600&auto=format&fit=crop&q=80',
    description: 'Complete Arduino starter kit with breadboard, jumper wires, LEDs, stepper motor, RFID module, and LCD display. Used for one robotics assignment.',
    postedDate: '3 days ago',
    views: 115,
    featured: true
  },
  {
    id: 'item-4',
    title: 'White Cotton Lab Coat (Medium - Unisex)',
    category: 'Lab Equipment',
    categoryId: 'lab-equipment',
    condition: 'Good',
    price: 0,
    transactionType: 'donate',
    exchangeTarget: null,
    seller: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      major: 'Biochemistry, Grad',
      verifiedCampus: true,
      rating: 5.0,
      responseRate: '1 hour'
    },
    location: 'Chemistry Complex Lab 204',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80',
    description: '100% cotton white lab coat with front pockets. Freshly laundered. Donating because I graduated and do not need lab gear anymore!',
    postedDate: '4 hours ago',
    views: 64,
    featured: true
  },
  {
    id: 'item-5',
    title: 'Python Data Structures & Algorithms Guide',
    category: 'Books',
    categoryId: 'books',
    condition: 'Fair',
    price: 12,
    transactionType: 'exchange',
    exchangeTarget: 'DBMS Textbook or Web Dev Book',
    seller: {
      name: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      major: 'Software Eng, Jr.',
      verifiedCampus: true,
      rating: 4.7,
      responseRate: '10 mins'
    },
    location: 'Campus Coffee Shop',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop&q=80',
    description: 'Essential reference book for coding interviews and CS202. Covers trees, graphs, dynamic programming, and sorting algorithms in Python.',
    postedDate: '5 days ago',
    views: 130,
    featured: true
  },
  {
    id: 'item-6',
    title: 'Waterproof Campus Laptop Backpack (25L)',
    category: 'Bags',
    categoryId: 'bags',
    condition: 'Like New',
    price: 20,
    transactionType: 'sell',
    exchangeTarget: null,
    seller: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      major: 'Design & Architecture, Sr.',
      verifiedCampus: true,
      rating: 4.9,
      responseRate: '20 mins'
    },
    location: 'West Dorm Lounge',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    description: 'Padded laptop compartment (fits up to 15.6 inch), USB charging port pass-through, water bottle pockets, and ergonomic shoulder straps. Sleek charcoal grey.',
    postedDate: '2 days ago',
    views: 78,
    featured: true
  },
  {
    id: 'item-7',
    title: 'Engineering Graphics Mini Drawing Board & T-Square',
    category: 'Lab Equipment',
    categoryId: 'lab-equipment',
    condition: 'Good',
    price: 0,
    transactionType: 'donate',
    exchangeTarget: null,
    seller: {
      name: 'Rohan Mehta',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      major: 'Civil Engineering, Soph.',
      verifiedCampus: true,
      rating: 4.8,
      responseRate: '45 mins'
    },
    location: 'Engineering Quad',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
    description: 'A2 portable drafting board with parallel ruler and set squares. Free to any freshman taking Engineering Graphics EG101!',
    postedDate: '1 day ago',
    views: 52,
    featured: false
  },
  {
    id: 'item-8',
    title: 'Wireless Over-Ear Headphones (Sony WH-CH510)',
    category: 'Electronics',
    categoryId: 'electronics',
    condition: 'Like New',
    price: 22,
    transactionType: 'exchange',
    exchangeTarget: 'Bluetooth Speaker or USB-C Hub',
    seller: {
      name: 'Taylor Swift-Fan',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
      major: 'Business Admin, Jr.',
      verifiedCampus: true,
      rating: 5.0,
      responseRate: '15 mins'
    },
    location: 'Library Quiet Zone / Quad',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    description: '35 hour battery life, built-in mic for online lectures/calls, fast USB-C charging. Crisp sound quality.',
    postedDate: 'Just now',
    views: 18,
    featured: false
  }
];

export const TRUST_POINTS = [
  {
    icon: 'ShieldCheck',
    title: 'Campus Verified Community',
    description: 'Strictly for students with active .edu emails. Trade safely within your trusted university network.'
  },
  {
    icon: 'BadgePercent',
    title: 'Affordable Resources',
    description: 'Save up to 80% on expensive academic textbooks, calculators, lab coats, and tech supplies.'
  },
  {
    icon: 'Repeat',
    title: 'Zero-Cash Exchange',
    description: 'Our standout feature! Swap items directly with peers. Got a book you finished? Trade it for what you need.'
  },
  {
    icon: 'Leaf',
    title: 'Sustainable Eco Campus',
    description: 'Divert functional items from campus waste. Give books and gear a second life right on campus.'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Explore & Search',
    description: 'Browse verified student listings by category, condition, or availability near your campus building.',
    icon: 'Search'
  },
  {
    step: '02',
    title: 'Choose Buy, Donate or Swap',
    description: 'Filter by cash purchase, free donation, or direct item-for-item exchange request.',
    icon: 'ArrowLeftRight'
  },
  {
    step: '03',
    title: 'Connect Instantly',
    description: 'Send a quick message to coordinate a safe meetup at the library, student union, or lab lobby.',
    icon: 'MessageSquare'
  },
  {
    step: '04',
    title: 'Reuse & Save Money',
    description: 'Complete the handoff in person with zero shipping fees, zero wait time, and maximum savings.',
    icon: 'CheckCircle2'
  }
];

export const EXCHANGE_EXAMPLE = {
  quote: "You don't always need money. Sometimes you just need the right exchange partner.",
  headline: "Trade What You Have For What You Need",
  description: "ReUseHub makes textbook and gear exchange frictionless. Match your unused items with fellow students across departments without spending a dime.",
  scenario: {
    studentA: {
      name: "Student A (Alex)",
      hasItem: "DBMS Textbook",
      wantsItem: "Python Book",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
    },
    studentB: {
      name: "Student B (David)",
      hasItem: "Python Book",
      wantsItem: "DBMS Textbook",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80"
    }
  }
};
