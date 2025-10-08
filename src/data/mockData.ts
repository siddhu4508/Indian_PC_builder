import { Component } from "@/types/component";

export const mockComponents: Component[] = [
  // CPUs
  {
    id: "cpu-1",
    name: "AMD Ryzen 7 7700X",
    category: "cpu",
    brand: "AMD",
    model: "7700X",
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&q=80",
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800&q=80"
    ],
    description: "High-performance 8-core processor perfect for gaming and content creation",
    features: [
      "8 Cores, 16 Threads",
      "Base Clock: 4.5 GHz",
      "Max Boost: 5.4 GHz",
      "AM5 Socket",
      "105W TDP"
    ],
    specifications: {
      "Cores": "8",
      "Threads": "16",
      "Base Clock": "4.5 GHz",
      "Max Boost Clock": "5.4 GHz",
      "Socket": "AM5",
      "TDP": "105W",
      "Cache": "32MB L3",
      "Architecture": "Zen 4"
    },
    benchmarks: [
      { test: "Cinebench R23 Multi", score: 28500, unit: "points", comparison: "higher-better" },
      { test: "Gaming Performance", score: 165, unit: "fps avg", comparison: "higher-better" },
      { test: "Power Consumption", score: 105, unit: "watts", comparison: "lower-better" }
    ],
    reviews: [
      {
        id: "r1",
        author: "TechReviewer",
        rating: 5,
        title: "Excellent performance",
        content: "Great CPU for both gaming and productivity tasks. Runs cool and efficient.",
        date: "2024-01-15",
        verified: true
      },
      {
        id: "r2",
        author: "GamerPro",
        rating: 4,
        title: "Good for gaming",
        content: "Solid performance in games, though a bit pricey.",
        date: "2024-01-10",
        verified: true
      }
    ],
    prices: [
      {
        retailer: "Amazon.in",
        price: 32999,
        originalPrice: 35999,
        discount: 8,
        shipping: 0,
        availability: "in-stock",
        sellerRating: 4.5,
        url: "#"
      },
      {
        retailer: "Flipkart",
        price: 33499,
        shipping: 99,
        availability: "in-stock",
        sellerRating: 4.3,
        url: "#"
      },
      {
        retailer: "MDComputers",
        price: 32799,
        shipping: 150,
        availability: "in-stock",
        sellerRating: 4.7,
        url: "#"
      }
    ],
    priceHistory: [
      { date: "2024-01-01", price: 35999, retailer: "Amazon.in" },
      { date: "2024-01-15", price: 32999, retailer: "Amazon.in" },
      { date: "2024-01-01", price: 34999, retailer: "Flipkart" },
      { date: "2024-01-15", price: 33499, retailer: "Flipkart" }
    ],
    compatibility: {
      socket: "AM5",
      powerRequirement: 105
    }
  },
  {
    id: "cpu-2",
    name: "Intel Core i5-13600K",
    category: "cpu",
    brand: "Intel",
    model: "i5-13600K",
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&q=80"
    ],
    description: "Versatile mid-range processor with excellent gaming performance",
    features: [
      "14 Cores (6P+8E), 20 Threads",
      "P-Core Base: 3.5 GHz",
      "P-Core Boost: 5.1 GHz",
      "LGA1700 Socket",
      "125W TDP"
    ],
    specifications: {
      "Cores": "14 (6P+8E)",
      "Threads": "20",
      "P-Core Base Clock": "3.5 GHz",
      "P-Core Boost": "5.1 GHz",
      "Socket": "LGA1700",
      "TDP": "125W",
      "Cache": "24MB L3"
    },
    benchmarks: [
      { test: "Cinebench R23 Multi", score: 26800, unit: "points", comparison: "higher-better" },
      { test: "Gaming Performance", score: 158, unit: "fps avg", comparison: "higher-better" }
    ],
    reviews: [
      {
        id: "r3",
        author: "PCBuilder",
        rating: 4,
        title: "Great value",
        content: "Excellent price-to-performance ratio for gaming builds.",
        date: "2024-01-12",
        verified: true
      }
    ],
    prices: [
      {
        retailer: "Amazon.in",
        price: 28999,
        shipping: 0,
        availability: "in-stock",
        sellerRating: 4.5,
        url: "#"
      },
      {
        retailer: "PrimeABGB",
        price: 28499,
        shipping: 200,
        availability: "in-stock",
        sellerRating: 4.6,
        url: "#"
      }
    ],
    priceHistory: [
      { date: "2024-01-01", price: 29999, retailer: "Amazon.in" },
      { date: "2024-01-15", price: 28999, retailer: "Amazon.in" }
    ],
    compatibility: {
      socket: "LGA1700",
      powerRequirement: 125
    }
  },
  // GPUs
  {
    id: "gpu-1",
    name: "NVIDIA RTX 4070 Super",
    category: "gpu",
    brand: "NVIDIA",
    model: "RTX 4070 Super",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=80"
    ],
    description: "High-performance graphics card for 1440p gaming and content creation",
    features: [
      "12GB GDDR6X Memory",
      "2475 MHz Boost Clock",
      "7168 CUDA Cores",
      "Ray Tracing & DLSS 3",
      "220W TDP"
    ],
    specifications: {
      "Memory": "12GB GDDR6X",
      "Memory Bus": "192-bit",
      "Boost Clock": "2475 MHz",
      "CUDA Cores": "7168",
      "RT Cores": "56",
      "Tensor Cores": "224",
      "TDP": "220W"
    },
    benchmarks: [
      { test: "3DMark Time Spy", score: 18500, unit: "points", comparison: "higher-better" },
      { test: "Cyberpunk 2077 1440p", score: 85, unit: "fps", comparison: "higher-better" },
      { test: "Power Consumption", score: 220, unit: "watts", comparison: "lower-better" }
    ],
    reviews: [
      {
        id: "r4",
        author: "GameTester",
        rating: 5,
        title: "Perfect for 1440p",
        content: "Handles all modern games at 1440p with high settings. DLSS 3 is amazing.",
        date: "2024-01-14",
        verified: true
      }
    ],
    prices: [
      {
        retailer: "Amazon.in",
        price: 62999,
        originalPrice: 65999,
        discount: 5,
        shipping: 0,
        availability: "in-stock",
        sellerRating: 4.4,
        url: "#"
      },
      {
        retailer: "Flipkart",
        price: 63999,
        shipping: 0,
        availability: "limited",
        sellerRating: 4.2,
        url: "#"
      }
    ],
    priceHistory: [
      { date: "2024-01-01", price: 65999, retailer: "Amazon.in" },
      { date: "2024-01-15", price: 62999, retailer: "Amazon.in" }
    ],
    compatibility: {
      powerRequirement: 220,
      dimensions: { length: 304, width: 137, height: 61 }
    }
  },
  // Motherboards
  {
    id: "mb-1",
    name: "ASUS ROG Strix B650E-F Gaming WiFi",
    category: "motherboard",
    brand: "ASUS",
    model: "ROG Strix B650E-F",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800&q=80"
    ],
    description: "Premium ATX motherboard with PCIe 5.0 and WiFi 6E support",
    features: [
      "AM5 Socket",
      "PCIe 5.0 Support",
      "WiFi 6E & Bluetooth 5.3",
      "4x DDR5 DIMM Slots",
      "Multiple M.2 Slots"
    ],
    specifications: {
      "Socket": "AM5",
      "Chipset": "B650E",
      "Form Factor": "ATX",
      "Memory Support": "DDR5-5600+",
      "Memory Slots": "4x DIMM",
      "PCIe Slots": "1x PCIe 5.0 x16, 2x PCIe 4.0 x16",
      "M.2 Slots": "3x M.2",
      "USB Ports": "Multiple USB 3.2 Gen 2"
    },
    benchmarks: [],
    reviews: [
      {
        id: "r5",
        author: "BuilderPro",
        rating: 5,
        title: "Excellent build quality",
        content: "Great motherboard with all the features you need. Easy to build with.",
        date: "2024-01-13",
        verified: true
      }
    ],
    prices: [
      {
        retailer: "Amazon.in",
        price: 24999,
        shipping: 0,
        availability: "in-stock",
        sellerRating: 4.6,
        url: "#"
      },
      {
        retailer: "MDComputers",
        price: 24499,
        shipping: 150,
        availability: "in-stock",
        sellerRating: 4.7,
        url: "#"
      }
    ],
    priceHistory: [
      { date: "2024-01-01", price: 25999, retailer: "Amazon.in" },
      { date: "2024-01-15", price: 24999, retailer: "Amazon.in" }
    ],
    compatibility: {
      socket: "AM5",
      chipset: ["B650E"],
      memoryType: "DDR5",
      formFactor: "ATX"
    }
  },
  // Memory
  {
    id: "ram-1",
    name: "Corsair Vengeance LPX 32GB (2x16GB) DDR5-5600",
    category: "memory",
    brand: "Corsair",
    model: "Vengeance LPX DDR5-5600",
    image: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=800&q=80"
    ],
    description: "High-performance DDR5 memory kit optimized for gaming and productivity",
    features: [
      "32GB Total Capacity",
      "DDR5-5600 Speed",
      "Low Profile Design",
      "XMP 3.0 Support",
      "Aluminum Heat Spreader"
    ],
    specifications: {
      "Capacity": "32GB (2x16GB)",
      "Speed": "DDR5-5600",
      "Timings": "CL36-36-36-76",
      "Voltage": "1.25V",
      "Profile": "XMP 3.0",
      "Height": "31mm"
    },
    benchmarks: [
      { test: "Memory Bandwidth", score: 89600, unit: "MB/s", comparison: "higher-better" },
      { test: "Latency", score: 65, unit: "ns", comparison: "lower-better" }
    ],
    reviews: [
      {
        id: "r6",
        author: "MemoryExpert",
        rating: 4,
        title: "Solid performance",
        content: "Good DDR5 kit with stable performance. Works well with AMD and Intel.",
        date: "2024-01-11",
        verified: true
      }
    ],
    prices: [
      {
        retailer: "Amazon.in",
        price: 12999,
        shipping: 0,
        availability: "in-stock",
        sellerRating: 4.5,
        url: "#"
      },
      {
        retailer: "PrimeABGB",
        price: 12799,
        shipping: 100,
        availability: "in-stock",
        sellerRating: 4.6,
        url: "#"
      }
    ],
    priceHistory: [
      { date: "2024-01-01", price: 13999, retailer: "Amazon.in" },
      { date: "2024-01-15", price: 12999, retailer: "Amazon.in" }
    ],
    compatibility: {
      memoryType: "DDR5"
    }
  }
];

export const mockRetailers = [
  { name: "Amazon.in", logo: "🛒", rating: 4.5 },
  { name: "Flipkart", logo: "🛍️", rating: 4.3 },
  { name: "MDComputers", logo: "💻", rating: 4.7 },
  { name: "PrimeABGB", logo: "🎮", rating: 4.6 },
  { name: "Vedant Computers", logo: "🖥️", rating: 4.4 }
];