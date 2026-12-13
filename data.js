// AURA 101 TECH WORLD - Product Catalog Data
// Currency: UGX (Ugandan Shilling)
// Updated from Admin Control Center

const STORE_CONFIG = {
  "name": "AURA 101 TECH WORLD",
  "tagline": "Your Tech, Our Priority.",
  "whatsappNumber": "256759375151",
  "displayPhone": "+256 759 375 151",
  "location": "Kampala, Uganda • Countrywide Delivery",
  "currency": "UGX",
  "exchangeRateNotice": "Online Store • Fast delivery across Kampala & all regions of Uganda • WhatsApp Orders",
  "trustBullets": "Genuine Tech • Fast Delivery across Uganda • Cash on delivery / Mobile Money available • 100% Original Products"
};
if (typeof window !== 'undefined') window.STORE_CONFIG = STORE_CONFIG;

const CATEGORIES = [
  {
    "id": "all",
    "name": "All Categories",
    "icon": "✨",
    "image": "assets/images/logo.png"
  },
  {
    "id": "phones",
    "name": "Smartphones",
    "icon": "📱",
    "image": "assets/images/categories/smartphones.jpg"
  },
  {
    "id": "portable-speakers",
    "name": "Speakers",
    "icon": "🔊",
    "image": "assets/images/categories/speakers.jpg"
  },
  {
    "id": "headphones",
    "name": "EarPods",
    "icon": "🎧",
    "image": "assets/images/categories/headphones.jpg"
  },
  {
    "id": "power-banks",
    "name": "Power Banks",
    "icon": "🔋",
    "image": "assets/images/categories/powerbanks.jpg"
  },
  {
    "id": "accessories",
    "name": "Accessories",
    "icon": "🔌",
    "image": "assets/images/categories/accessories.jpg"
  }
];

const PRODUCTS = [
  {
    "id": "aura-custom-mwfqp5avk7hk",
    "name": "Samsung Galaxy Z Fold8 Ultra 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Samaugs",
    "price": 6850000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/prod_1794620480801_zdu2ct.jpg",
    "specsSummary": "256GB",
    "description": "Samsung Galaxy Z Fold8 Ultra 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true,
    "colors": [],
    "specs": {}
  },
  {
    "id": "aura-custom-mwfqggb03wju",
    "name": "Samsung Galaxy  Z Fold8 Ultra 512GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Samaugs",
    "price": 7500000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/prod_1794620075156_zpdfu4.jpg",
    "specsSummary": "512GB",
    "description": "Samsung Galaxy  Z Fold8 Ultra 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true,
    "colors": [],
    "specs": {}
  },
  {
    "id": "aura-custom-mwfq8y99i68h",
    "name": "Samsung Galaxy Z Fold8 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Samaugs",
    "price": 6450000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/prod_1794619725170_q5a0vg.jpg",
    "specsSummary": "256GB",
    "description": "Samsung Galaxy Z Fold8 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true,
    "colors": [],
    "specs": {}
  },
  {
    "id": "aura-custom-mwfq63jq25mx",
    "name": "Samsung Galaxy Z Fold8 512GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Samaugs",
    "price": 6750000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/prod_1794619592061_f4z1iu.jpg",
    "specsSummary": "512GB",
    "description": "Samsung Galaxy Z Fold8 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true,
    "colors": [],
    "specs": {}
  },
  {
    "id": "aura-custom-mwfpsm68oqwc",
    "name": "Samsung Galaxy A27 5G 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Samaugs",
    "price": 1350000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/prod_1794619345906_2xwjcj.jpg",
    "specsSummary": "256GB",
    "description": "Samsung Galaxy A27 5G 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true,
    "colors": [],
    "specs": {}
  },
  {
    "id": "aura-custom-mwfpcl18wqlo",
    "name": "Samsung Galaxy M17 5G 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Samaugs",
    "price": 850000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/prod_1794618215049_3fhy7p.jpg",
    "specsSummary": "128GB",
    "description": "Samsung Galaxy M17 5G 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true,
    "colors": [],
    "specs": {}
  },
  {
    "id": "aura-custom-mwf7kpiq",
    "name": "iPhone 13 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 1600000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480866_yonbx1.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 13 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwf7nil2",
    "name": "iPhone 13 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 1800000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480864_rixqn7.jpg",
    "specsSummary": "256GB",
    "description": "iPhone 13 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwf8lgvn",
    "name": "iPhone 13 Pro 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2000000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480863_ls52k2.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 13 Pro 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwf97s5m",
    "name": "iPhone 13 Pro Max 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2150000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480862_orjw3y.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 13 Pro Max 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwf9nwg1",
    "name": "iPhone 14 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 1850000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480861_68lu7h.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 14 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwf9s8l3",
    "name": "iPhone 14 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2000000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480860_0027r8.jpg",
    "specsSummary": "256GB",
    "description": "iPhone 14 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwf9x708",
    "name": "iPhone 14 Pro 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2300000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480859_ct4dtw.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 14 Pro 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfa5ih1",
    "name": "iPhone 14 Pro Max 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2550000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480859_251104.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 14 Pro Max 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfaa4nq",
    "name": "iPhone 14 Pro Max 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2700000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480858_q9grfm.jpg",
    "specsSummary": "256GB",
    "description": "iPhone 14 Pro Max 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfbfwsw",
    "name": "iPhone 15 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2250000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480857_h8nv09.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 15 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfbkm7x",
    "name": "iPhone 15 Pro 512GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 3200000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480855_moauqu.jpg",
    "specsSummary": "512GB",
    "description": "iPhone 15 Pro 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfbqnhf",
    "name": "iPhone 15 Pro Max 1TB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 3750000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480854_2ciy7n.jpg",
    "specsSummary": "1TB",
    "description": "iPhone 15 Pro Max 1TB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfbuec5",
    "name": "iPhone 15 Plus 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2600000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480852_n1vro0.jpg",
    "specsSummary": "256GB",
    "description": "iPhone 15 Plus 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfc5ylb",
    "name": "iPhone 16 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 2750000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480851_yzbm0g.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 16 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfcbvd5",
    "name": "iPhone 16 Pro 512GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 4000000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480849_afmmj9.jpg",
    "specsSummary": "512GB",
    "description": "iPhone 16 Pro 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfczuta",
    "name": "iPhone 16 Pro Max 1TB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 4950000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480848_ow603f.jpg",
    "specsSummary": "1TB",
    "description": "iPhone 16 Pro Max 1TB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfd5ytf",
    "name": "iPhone 16 Plus 128GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 3200000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480846_6ft89c.jpg",
    "specsSummary": "128GB",
    "description": "iPhone 16 Plus 128GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwffwrsy",
    "name": "iPhone 17 512GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 4199993,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480845_7m1mhq.jpg",
    "specsSummary": "512GB",
    "description": "iPhone 17 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfg1o06",
    "name": "iPhone 17 Air 512GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 4500000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480844_3ttyik.jpg",
    "specsSummary": "512GB",
    "description": "iPhone 17 Air 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfgak0t",
    "name": "iPhone 17 Pro Max 1TB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 7350000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480843_gmxvub.jpg",
    "specsSummary": "ITB",
    "description": "iPhone 17 Pro Max 1TB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfgme7i",
    "name": "iPhone 17 Pro Max 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 6100000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480842_kd7lbg.jpg",
    "specsSummary": "256GB",
    "description": "iPhone 17 Pro Max 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfgtc3b",
    "name": "iPhone 17 Pro 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 5050000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480841_c5vjty.jpg",
    "specsSummary": "256GB",
    "description": "iPhone 17 Pro 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfh1gyw",
    "name": "iPhone 18 Pro 512GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 7750000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480840_p2e946.jpg",
    "specsSummary": "512GB",
    "description": "iPhone 18 Pro 512GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfh7ifw",
    "name": "iPhone 18 Pro Max 1TB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 10700000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480839_i6d63u.jpg",
    "specsSummary": "1TB",
    "description": "iPhone 18 Pro Max 1TB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "aura-custom-mwfhju06",
    "name": "iPhone 18 Pro 256GB",
    "category": "phones",
    "categoryName": "Smartphones",
    "brand": "Apple",
    "price": 6700000,
    "badge": "Hot Deal",
    "image": "assets/images/uploads/sync_1794620480838_hyn10y.jpg",
    "specsSummary": "256GB",
    "description": "iPhone 18 Pro 256GB - Authentic premium product available with fast delivery across Kampala and all regions of Uganda.",
    "rating": 5,
    "inStock": true
  },
  {
    "id": "anker-65w-gan-charger",
    "name": "Anker 65W GaNPrime Fast Wall Charger",
    "specsSummary": "3-Port (2 USB-C + 1 USB-A) • PowerIQ 4.0 • Compact Folding Plug",
    "category": "accessories",
    "categoryName": "Accessories",
    "brand": "Anker",
    "price": 195000,
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=450&q=75",
    "badge": "Essential",
    "rating": 4.9,
    "reviewsCount": 88,
    "inStock": true,
    "specs": {
      "Total Wattage": "65W High-Speed Output",
      "Ports": "2x USB-C PD 3.0 + 1x USB-A Fast Charge",
      "Compatibility": "MacBook, iPhone 17/18, Samsung Galaxy, iPad, Laptops",
      "Safety Tech": "ActiveShield 2.0 Temperature Monitoring"
    },
    "description": "Charge your laptop, phone, and earbuds simultaneously from one sleek, ultra-efficient GaN wall adapter."
  },
  {
    "id": "jbl-charge-5",
    "name": "JBL Charge 5 Waterproof Portable Bluetooth Speaker",
    "specsSummary": "IP67 Waterproof & Dustproof • 20 Hours Playtime • Built-in Powerbank",
    "category": "portable-speakers",
    "categoryName": "Portable speakers",
    "brand": "JBL",
    "price": 720000,
    "image": "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=450&q=75",
    "badge": "Party Legend",
    "rating": 4.9,
    "reviewsCount": 145,
    "inStock": true,
    "specs": {
      "Sound Output": "Optimized long-excursion driver + separate tweeter + dual passive radiators",
      "Battery": "7500mAh battery providing up to 20 hours playback & charges your phone",
      "Protection": "IP67 waterproof and dustproof rating"
    },
    "description": "Take the party with you no matter what the weather. Delivering bold JBL Original Pro Sound with long excursion drivers and separate tweeter."
  },
  {
    "id": "jbl-boombox-3",
    "name": "JBL Boombox 3 Massive Deep Bass Bluetooth Speaker",
    "specsSummary": "3-Way Speaker System • 24 Hours Battery • IP67 Rugged",
    "category": "portable-speakers",
    "categoryName": "Portable speakers",
    "brand": "JBL",
    "price": 2150000,
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=450&q=75",
    "badge": "Monster Sound",
    "rating": 5,
    "reviewsCount": 63,
    "inStock": true,
    "specs": {
      "Output": "180W RMS (AC mode) / 136W RMS (Battery mode)",
      "Audio": "Subwoofer + 2 mid-range drivers + 2 tweeters for lower distortion",
      "Build": "Sturdy metal handle with silicone grip"
    },
    "description": "Monstrous sound and the deepest bass you can carry. Features a new 3-way acoustic design with higher sensitivity and lower distortion."
  },
  {
    "id": "sony-wh-1000xm5",
    "name": "Sony WH-1000XM5 Wireless Noise-Cancelling Headphones",
    "specsSummary": "Industry-Leading ANC • Auto NC Optimizer • 30h Battery • LDAC",
    "category": "headphones",
    "categoryName": "EarPods",
    "brand": "Sony",
    "price": 1380000,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=450&q=75",
    "badge": "#1 Noise Cancelling",
    "rating": 5,
    "reviewsCount": 120,
    "inStock": true,
    "specs": {
      "Noise Cancelling": "Two processors and 8 microphones for unmatched active noise cancellation",
      "Call Quality": "4 beamforming microphones with AI-powered noise reduction",
      "Battery": "30 hours with fast charge (3 min charge gives 3 hours playback)"
    },
    "description": "Rewrite the rules for distraction-free listening. Exceptional sound clarity, comfortable soft-fit leather, and industry-leading noise cancellation."
  },
  {
    "id": "apple-airpods-max",
    "name": "Apple AirPods Max Wireless Over-Ear Headphones",
    "specsSummary": "Computational Audio • Active Noise Cancellation • Spatial Audio",
    "category": "headphones",
    "categoryName": "EarPods",
    "brand": "Apple",
    "price": 2650000,
    "image": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=450&q=75",
    "badge": "Luxury Audio",
    "rating": 4.9,
    "reviewsCount": 57,
    "inStock": true,
    "specs": {
      "Acoustics": "Apple-designed dynamic driver with custom neodymium ring magnets",
      "Features": "Transparency mode, Personalized Spatial Audio with dynamic head tracking",
      "Build": "Knit-mesh canopy with anodized aluminum ear cups"
    },
    "description": "The ultimate personal listening experience. High-fidelity audio, effortless Apple setup, and computational sound that envelops your senses."
  },
  {
    "id": "oraimo-30000mah-powerbank",
    "name": "Oraimo 30,000mAh 22.5W Ultra-High Capacity Power Bank",
    "specsSummary": "30,000mAh Monster Battery • 22.5W AniFast • LED Torch • 3 Outputs",
    "category": "power-banks",
    "categoryName": "Power banks",
    "brand": "Oraimo",
    "price": 195000,
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=450&q=75",
    "badge": "Long Lasting",
    "rating": 4.8,
    "reviewsCount": 160,
    "inStock": true,
    "specs": {
      "Capacity": "30,000mAh massive battery capacity",
      "Outputs": "Dual USB-A + Type-C 22.5W fast charge ports",
      "Utility": "Integrated emergency LED flashlight and anti-scratch surface"
    },
    "description": "Unmatched battery endurance. Ideal for travelers, power cuts, and outdoor trips across Uganda. Keeps all your devices powered for days."
  },
  {
    "id": "apple-20w-charger-cable-bundle",
    "name": "Apple Original 20W USB-C Power Adapter + Braided Cable",
    "specsSummary": "Fast 20W Charging • Genuine Apple • Braided 1m USB-C Cable",
    "category": "accessories",
    "categoryName": "Accessories",
    "brand": "Apple",
    "price": 130000,
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=450&q=75",
    "badge": "Best Seller",
    "rating": 4.9,
    "reviewsCount": 110,
    "inStock": true,
    "specs": {
      "Wattage": "20W High Speed Power Delivery (PD 3.0)",
      "Compatibility": "iPhone 11 through iPhone 17 series, iPads & AirPods",
      "Cable": "Durable reinforced braided USB-C to USB-C cable included"
    },
    "description": "Charges your iPhone to 50% in just 30 minutes. 100% genuine Apple power adapter with authentic serial number verification."
  },
  {
    "id": "baseus-magsafe-car-mount-charger",
    "name": "Baseus MagSafe 15W Fast Wireless Car Charger & Mount",
    "specsSummary": "15W Magnetic Fast Charge • 360° Air Vent Mount • Strong N52 Magnets",
    "category": "accessories",
    "categoryName": "Accessories",
    "brand": "Baseus",
    "price": 180000,
    "image": "https://images.unsplash.com/photo-1609592424109-dd9892f1b177?auto=format&fit=crop&w=450&q=75",
    "badge": "Trending Tech",
    "rating": 4.8,
    "reviewsCount": 64,
    "inStock": true,
    "specs": {
      "Power": "15W Qi Fast Wireless Charging with auto-clamping magnetic alignment",
      "Mount Type": "High-durability aircraft alloy air vent hook & dashboard suction base",
      "Security": "Over-heat & over-voltage protection"
    },
    "description": "Snap and go! Powerful N52 magnets hold your smartphone securely even on rough Ugandan roads while fast-charging wirelessly."
  }
];

// Format UGX Currency
function formatUGX(amount) {
  if (typeof amount !== 'number') amount = Number(amount) || 0;
  return "UGX " + amount.toLocaleString('en-US');
}

// Generate Lead Reference
function generateLeadRef() {
  const chars = '0123456789abcdef';
  let ref = 'AURA-';
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

// Build WhatsApp Product Message
function buildWhatsAppProductMessage(product, selectedSpecs = {}) {
  const ref = generateLeadRef();
  const phone = STORE_CONFIG.whatsappNumber;
  const priceFormatted = formatUGX(product.price);
  
  let specsText = '';
  if (selectedSpecs.color) specsText += `[Color: ${selectedSpecs.color}]`;
  if (selectedSpecs.storage) specsText += ` [Storage: ${selectedSpecs.storage}]`;

  const baseUrl = (typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin !== 'null' && (!window.location.href || !window.location.href.startsWith('file:'))) 
    ? `${window.location.origin}${window.location.pathname}` 
    : 'https://aura101techworld.com/';

  const message = `Hello ${STORE_CONFIG.name}, I would like to order ${product.name}${specsText ? ' – ' + specsText : ''}. Listed price: ${priceFormatted}. Please confirm availability, the final total and delivery options.
Product link: ${baseUrl}?product=${product.id}
Lead reference: ${ref}
Lead source: Website`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// Build WhatsApp Cart Message
function buildWhatsAppCartMessage(cartItems, customerNote = '') {
  const ref = generateLeadRef();
  const phone = STORE_CONFIG.whatsappNumber;
  
  let total = 0;
  let itemsList = '';
  
  cartItems.forEach((item, index) => {
    const itemTotal = item.product.price * item.quantity;
    total += itemTotal;
    itemsList += `${index + 1}. ${item.product.name} (x${item.quantity}) - ${formatUGX(itemTotal)}\n`;
  });

  const message = `Hello ${STORE_CONFIG.name}, I would like to order the following items from my cart:

${itemsList}
Total Amount: ${formatUGX(total)}
Delivery: Nationwide Delivery / Kampala Pickup
${customerNote ? 'Note: ' + customerNote + '\n' : ''}Lead reference: ${ref}
Lead source: Website Cart Checkout
Please confirm item availability and payment details. Thank you!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

if (typeof window !== 'undefined') {
  window.STORE_CONFIG = STORE_CONFIG;
  window.CATEGORIES = CATEGORIES;
  window.PRODUCTS = PRODUCTS;
  window.formatUGX = formatUGX;
  window.buildWhatsAppProductMessage = buildWhatsAppProductMessage;
  window.buildWhatsAppCartMessage = buildWhatsAppCartMessage;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    STORE_CONFIG, 
    CATEGORIES, 
    PRODUCTS, 
    formatUGX, 
    buildWhatsAppProductMessage, 
    buildWhatsAppCartMessage 
  };
}
