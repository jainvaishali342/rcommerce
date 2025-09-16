// Dummy product data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 99.99,
        originalPrice: 129.99,
        image: "https://placehold.co/300x300/333/white?text=Headphones",
        images: [
            "https://placehold.co/500x500/333/white?text=Headphones+Main",
            "https://placehold.co/500x500/333/white?text=Headphones+Side",
            "https://placehold.co/500x500/333/white?text=Headphones+Back",
            "https://placehold.co/500x500/333/white?text=Headphones+Detail"
        ],
        rating: 4.5,
        reviewCount: 124,
        badge: "sale",
        description: "Experience premium sound quality with these comfortable wireless headphones. Features include active noise cancellation, 30-hour battery life, and seamless Bluetooth connectivity.",
        features: [
            "Active Noise Cancellation",
            "30-hour Battery Life",
            "Bluetooth 5.0",
            "Built-in Microphone",
            "Foldable Design"
        ],
        colors: ["black", "white", "blue", "red"],
        sizes: [],
        stock: 45,
        sku: "HDPHN-001",
        tags: ["headphones", "wireless", "bluetooth", "audio"]
    },
    {
        id: 2,
        name: "Premium Cotton T-Shirt",
        category: "clothing",
        price: 24.99,
        originalPrice: 29.99,
        image: "https://placehold.co/300x300/4a6/white?text=T-Shirt",
        images: [
            "https://placehold.co/500x500/4a6/white?text=TShirt+Front",
            "https://placehold.co/500x500/4a6/white?text=TShirt+Back",
            "https://placehold.co/500x500/4a6/white?text=TShirt+Detail",
            "https://placehold.co/500x500/4a6/white?text=TShirt+Fabric"
        ],
        rating: 4.8,
        reviewCount: 89,
        badge: "new",
        description: "Ultra-soft premium cotton t-shirt with a comfortable fit. This versatile basic tee is perfect for everyday wear and features durable stitching for long-lasting quality.",
        features: [
            "100% Premium Cotton",
            "Reinforced Stitching",
            "Pre-shrunk Fabric",
            "Tagless Design",
            "Machine Washable"
        ],
        colors: ["black", "white", "navy", "gray", "red"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 120,
        sku: "TSHRT-002",
        tags: ["t-shirt", "cotton", "clothing", "apparel"]
    },
    {
        id: 3,
        name: "Smart Home Speaker",
        category: "electronics",
        price: 149.99,
        originalPrice: 179.99,
        image: "https://placehold.co/300x300/333/white?text=Smart+Speaker",
        images: [
            "https://placehold.co/500x500/333/white?text=Speaker+Front",
            "https://placehold.co/500x500/333/white?text=Speaker+Side",
            "https://placehold.co/500x500/333/white?text=Speaker+Back",
            "https://placehold.co/500x500/333/white?text=Speaker+Detail"
        ],
        rating: 4.6,
        reviewCount: 203,
        badge: "sale",
        description: "Transform your home with this intelligent smart speaker. Control your smart home devices, play music, get weather updates, and more with simple voice commands.",
        features: [
            "Voice Assistant Integration",
            "Multi-room Audio Support",
            "Wi-Fi and Bluetooth Connectivity",
            "Smart Home Device Control",
            "High-quality Sound"
        ],
        colors: ["black", "white", "gray"],
        sizes: [],
        stock: 78,
        sku: "SPKR-003",
        tags: ["speaker", "smart home", "voice assistant", "audio"]
    },
    {
        id: 4,
        name: "Stainless Steel Water Bottle",
        category: "home",
        price: 19.99,
        originalPrice: 24.99,
        image: "https://placehold.co/300x300/09c/white?text=Water+Bottle",
        images: [
            "https://placehold.co/500x500/09c/white?text=Bottle+Front",
            "https://placehold.co/500x500/09c/white?text=Bottle+Side",
            "https://placehold.co/500x500/09c/white?text=Bottle+Cap",
            "https://placehold.co/500x500/09c/white?text=Bottle+Detail"
        ],
        rating: 4.7,
        reviewCount: 156,
        badge: "",
        description: "Keep your drinks cold for 24 hours or hot for 12 hours with this vacuum-insulated stainless steel water bottle. Durable, leak-proof, and perfect for everyday use.",
        features: [
            "Vacuum Insulation",
            "18/8 Food-grade Stainless Steel",
            "Leak-proof Design",
            "BPA-free",
            "Sweat-free Exterior"
        ],
        colors: ["silver", "black", "blue", "green", "pink"],
        sizes: ["500ml", "750ml", "1L"],
        stock: 200,
        sku: "BTTLE-004",
        tags: ["water bottle", "hydration", "stainless steel", "kitchen"]
    },
    {
        id: 5,
        name: "Ergonomic Office Chair",
        category: "home",
        price: 199.99,
        originalPrice: 249.99,
        image: "https://placehold.co/300x300/666/white?text=Office+Chair",
        images: [
            "https://placehold.co/500x500/666/white?text=Chair+Front",
            "https://placehold.co/500x500/666/white?text=Chair+Side",
            "https://placehold.co/500x500/666/white?text=Chair+Back",
            "https://placehold.co/500x500/666/white?text=Chair+Detail"
        ],
        rating: 4.4,
        reviewCount: 78,
        badge: "sale",
        description: "Enhance your workspace with this ergonomic office chair designed for maximum comfort during long work sessions. Features adjustable height, lumbar support, and breathable mesh back.",
        features: [
            "Adjustable Height and Armrests",
            "Lumbar Support",
            "Breathable Mesh Back",
            "360° Swivel",
            "Durable Nylon Base"
        ],
        colors: ["black", "gray"],
        sizes: [],
        stock: 35,
        sku: "CHAIR-005",
        tags: ["chair", "office", "furniture", "ergonomic"]
    },
    {
        id: 6,
        name: "Leather Wallet",
        category: "accessories",
        price: 39.99,
        originalPrice: 49.99,
        image: "https://placehold.co/300x300/963/white?text=Wallet",
        images: [
            "https://placehold.co/500x500/963/white?text=Wallet+Front",
            "https://placehold.co/500x500/963/white?text=Wallet+Open",
            "https://placehold.co/500x500/963/white?text=Wallet+Back",
            "https://placehold.co/500x500/963/white?text=Wallet+Detail"
        ],
        rating: 4.9,
        reviewCount: 45,
        badge: "",
        description: "Crafted from genuine leather, this slim wallet features multiple card slots, a bill compartment, and RFID blocking technology to protect your personal information.",
        features: [
            "Genuine Leather",
            "RFID Blocking Technology",
            "Multiple Card Slots",
            "Bill Compartment",
            "Slim Design"
        ],
        colors: ["brown", "black", "tan"],
        sizes: [],
        stock: 60,
        sku: "WLLET-006",
        tags: ["wallet", "leather", "accessories", "men's"]
    },
    {
        id: 7,
        name: "Wireless Charging Pad",
        category: "electronics",
        price: 29.99,
        originalPrice: 34.99,
        image: "https://placehold.co/300x300/333/white?text=Charging+Pad",
        images: [
            "https://placehold.co/500x500/333/white?text=Charger+Top",
            "https://placehold.co/500x500/333/white?text=Charger+Side",
            "https://placehold.co/500x500/333/white?text=Charger+Bottom",
            "https://placehold.co/500x500/333/white?text=Charger+Detail"
        ],
        rating: 4.3,
        reviewCount: 112,
        badge: "new",
        description: "Charge your compatible devices wirelessly with this sleek charging pad. Features fast charging technology and a non-slip surface to keep your device secure.",
        features: [
            "Qi Wireless Charging",
            "Fast Charging Technology",
            "LED Indicator",
            "Non-slip Surface",
            "Compact Design"
        ],
        colors: ["black", "white"],
        sizes: [],
        stock: 85,
        sku: "CHRG-007",
        tags: ["charger", "wireless", "electronics", "accessories"]
    },
    {
        id: 8,
        name: "Running Shoes",
        category: "clothing",
        price: 89.99,
        originalPrice: 109.99,
        image: "https://placehold.co/300x300/f60/white?text=Running+Shoes",
        images: [
            "https://placehold.co/500x500/f60/white?text=Shoes+Side",
            "https://placehold.co/500x500/f60/white?text=Shoes+Top",
            "https://placehold.co/500x500/f60/white?text=Shoes+Bottom",
            "https://placehold.co/500x500/f60/white?text=Shoes+Back"
        ],
        rating: 4.6,
        reviewCount: 87,
        badge: "sale",
        description: "Engineered for performance and comfort, these running shoes feature responsive cushioning, breathable mesh upper, and durable rubber outsole for excellent traction on various surfaces.",
        features: [
            "Responsive Cushioning",
            "Breathable Mesh Upper",
            "Durable Rubber Outsole",
            "Lightweight Design",
            "Reflective Elements"
        ],
        colors: ["black/white", "blue/gray", "red/black"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        stock: 50,
        sku: "SHOES-008",
        tags: ["shoes", "running", "athletic", "footwear"]
    },
    {
        id: 9,
        name: "Ceramic Coffee Mug Set",
        category: "home",
        price: 24.99,
        originalPrice: 29.99,
        image: "https://placehold.co/300x300/963/white?text=Coffee+Mugs",
        images: [
            "https://placehold.co/500x500/963/white?text=Mugs+Set",
            "https://placehold.co/500x500/963/white?text=Mug+Single",
            "https://placehold.co/500x500/963/white?text=Mugs+Stacked",
            "https://placehold.co/500x500/963/white?text=Mug+Detail"
        ],
        rating: 4.8,
        reviewCount: 64,
        badge: "",
        description: "Start your morning right with this set of 4 ceramic coffee mugs. Each 12oz mug features a comfortable handle and is microwave and dishwasher safe for convenient everyday use.",
        features: [
            "Set of 4 Mugs",
            "12oz Capacity",
            "Durable Ceramic",
            "Microwave Safe",
            "Dishwasher Safe"
        ],
        colors: ["white", "black", "assorted"],
        sizes: [],
        stock: 75,
        sku: "MUGS-009",
        tags: ["mugs", "coffee", "kitchen", "ceramic"]
    },
    {
        id: 10,
        name: "Bluetooth Fitness Tracker",
        category: "electronics",
        price: 49.99,
        originalPrice: 59.99,
        image: "https://placehold.co/300x300/333/white?text=Fitness+Tracker",
        images: [
            "https://placehold.co/500x500/333/white?text=Tracker+Front",
            "https://placehold.co/500x500/333/white?text=Tracker+Side",
            "https://placehold.co/500x500/333/white?text=Tracker+Back",
            "https://placehold.co/500x500/333/white?text=Tracker+OnWrist"
        ],
        rating: 4.4,
        reviewCount: 136,
        badge: "new",
        description: "Track your fitness goals with this feature-packed smart band. Monitor heart rate, count steps, analyze sleep patterns, receive notifications, and more with up to 7 days of battery life.",
        features: [
            "Heart Rate Monitoring",
            "Step Counter & Distance Tracking",
            "Sleep Analysis",
            "Smartphone Notifications",
            "Water Resistant"
        ],
        colors: ["black", "blue", "pink"],
        sizes: [],
        stock: 95,
        sku: "FTNS-010",
        tags: ["fitness", "tracker", "smartwatch", "electronics"]
    },
    {
        id: 11,
        name: "Denim Jacket",
        category: "clothing",
        price: 59.99,
        originalPrice: 79.99,
        image: "https://placehold.co/300x300/36c/white?text=Denim+Jacket",
        images: [
            "https://placehold.co/500x500/36c/white?text=Jacket+Front",
            "https://placehold.co/500x500/36c/white?text=Jacket+Back",
            "https://placehold.co/500x500/36c/white?text=Jacket+Side",
            "https://placehold.co/500x500/36c/white?text=Jacket+Detail"
        ],
        rating: 4.7,
        reviewCount: 52,
        badge: "sale",
        description: "Classic denim jacket with a modern fit. Features a button-up front, chest pockets, and adjustable waist tabs. Perfect for layering in any season.",
        features: [
            "100% Cotton Denim",
            "Button Closure",
            "Chest Pockets",
            "Adjustable Waist Tabs",
            "Machine Washable"
        ],
        colors: ["blue", "black", "light wash"],
        sizes: ["S", "M", "L", "XL"],
        stock: 40,
        sku: "JCKT-011",
        tags: ["jacket", "denim", "clothing", "outerwear"]
    },
    {
        id: 12,
        name: "Scented Candle Set",
        category: "home",
        price: 34.99,
        originalPrice: 39.99,
        image: "https://placehold.co/300x300/963/white?text=Candle+Set",
        images: [
            "https://placehold.co/500x500/963/white?text=Candles+Set",
            "https://placehold.co/500x500/963/white?text=Candle+Single",
            "https://placehold.co/500x500/963/white?text=Candle+Lit",
            "https://placehold.co/500x500/963/white?text=Candle+Detail"
        ],
        rating: 4.9,
        reviewCount: 38,
        badge: "new",
        description: "Create a warm and inviting atmosphere with this set of 3 scented candles. Each candle is made from natural soy wax with cotton wicks and offers approximately 30 hours of burn time.",
        features: [
            "Set of 3 Candles",
            "Natural Soy Wax",
            "Cotton Wicks",
            "30-Hour Burn Time",
            "Reusable Glass Containers"
        ],
        colors: [],
        sizes: [],
        stock: 65,
        sku: "CNDL-012",
        tags: ["candles", "home decor", "scented", "gift"]
    }
];

// Function to get all products
function getAllProducts() {
    return products;
}

// Function to get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Function to get products by category
function getProductsByCategory(category) {
    if (category === 'all') {
        return products;
    }
    return products.filter(product => product.category === category);
}

// Function to get related products (same category, excluding the current product)
function getRelatedProducts(productId, limit = 4) {
    const currentProduct = getProductById(productId);
    if (!currentProduct) return [];
    
    return products
        .filter(product => product.category === currentProduct.category && product.id !== currentProduct.id)
        .slice(0, limit);
}

// Function to search products
function searchProducts(query) {
    query = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
    );
}

// Function to format price
function formatPrice(price) {
    return '$' + price.toFixed(2);
}

// Function to calculate discount percentage
function calculateDiscountPercentage(originalPrice, currentPrice) {
    if (!originalPrice || originalPrice <= currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}