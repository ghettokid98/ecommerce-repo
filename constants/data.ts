import { BlogType, ProductCategoryType, ProductType } from '@/components/type';
import { Truck, GitCompareArrows, Headset, ShieldCheck } from "lucide-react";


export const headerData = [
  { title: "Home", href: "/" },
  { title: "Shop", href: "/shop" },
  { title: "Contact", href: "/contact" },
  { title: "Hot Deal", href: "/deal/status" },
]

export const productTypes: ProductCategoryType[] = [
  { id: 1, title: "All", value: "all", url: "/images/3.avif", count: 10 },
  { id: 2, title: "Men", value: "men", url: "/images/3.avif", count: 3 },
  { id: 3, title: "Women", value: "women", url: "/images/women.jpg", count: 3 },
  { id: 4, title: "Kids", value: "kids", url: "/images/kids.webp", count: 1 },
  { id: 5, title: "Ties", value: "ties", url: "/images/tie.jpg", count: 1 },
  { id: 6, title: "Other", value: "others", url: "/images/shoes.jpg", count: 2 },
];





export const slides = [
  {
    id: 1,
    title: "Limited Time: Black Friday",
    highlight: "70% OFF",
    description: "Sitewide sale on premium products",
    timer: "02:18:45",
    bgColor: "bg-gradient-to-r from-neutral-900 via-purple-900 to-neutral-900",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80",
    cta: "Shop Now"
  },
  {
    id: 2,
    title: "New Arrivals",
    highlight: "2024 Collection",
    description: "Fresh styles just landed",
    badge: "Trending",
    bgColor: "bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    cta: "Explore"
  },
  {
    id: 3,
    title: "Premium Electronics",
    highlight: "Free Shipping",
    description: "On all orders above $199",
    bgColor: "bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-900",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80",
    cta: "Discover"
  }
];


export const products: ProductType[] = [
  {
    id: 1,
    name: "Adidas CoreFit T-Shirt",
    category: "men",
    price: 39.99,
    discountPrice: 29.99,
    brand: "Adidas",
    stock: 42,
    shortDescription: "Lightweight sports t-shirt designed for comfort.",
    description:
      "This Adidas CoreFit T-Shirt is made with breathable fabric ideal for workouts and daily wear. Features moisture-wicking technology and a comfortable fit.",
    image: "/images/1.jpeg",
    rating: 4.5,
    status: "new",
    tags: ["sports", "cotton", "training"],
    colors: ["black", "white", "navy"],
    sizes: ["S", "M", "L", "XL"],
    sku: "AD-CFT-001"
  },
  {
    id: 2,
    name: "Nike Air Max 270",
    category: "men",
    price: 149.99,
    discountPrice: 119.99,
    brand: "Nike",
    stock: 12,
    shortDescription: "Comfort-focused running sneakers.",
    description:
      "Nike Air Max 270 combines modern cushioning tech with premium, stylish materials. Features the tallest Air unit for maximum comfort.",
    image: "/images/7.jpg",
    rating: 4.7,
    status: "hot",
    tags: ["running", "comfort", "air-cushion"],
    colors: ["black", "white", "red"],
    sizes: ["8", "9", "10", "11", "12"],
    sku: "NK-AM270-002"
  },
  {
    id: 3,
    name: "Samsung Galaxy Buds Pro",
    category: "men",
    price: 199.99,
    discountPrice: 159.99,
    brand: "Samsung",
    stock: 30,
    shortDescription: "Premium wireless earbuds with noise cancellation.",
    description:
      "Galaxy Buds Pro deliver high-quality sound, long battery life, and active noise cancelling. Perfect for calls, music, and immersive audio experiences.",
    image: "/images/6.png",
    rating: 4.3,
    status: "new",
    tags: ["wireless", "noise-cancelling", "bluetooth"],
    colors: ["black", "silver", "violet"],
    sku: "SS-GBP-003"
  },
  {
    id: 4,
    name: "Apple AirPods Pro (2nd Gen)",
    category: "women",
    price: 249.99,
    brand: "Apple",
    stock: 25,
    shortDescription: "Premium noise-cancelling wireless earbuds.",
    description:
      "AirPods Pro (2nd generation) with Active Noise Cancellation and Adaptive Transparency. MagSafe Charging Case with speaker and lanyard loop.",
    image: "/images/women.jpg",
    rating: 4.8,
    status: "hot",
    tags: ["apple", "noise-cancelling", "mag-safe"],
    colors: ["white"],
    sku: "AP-APP-004"
  },
  {
    id: 5,
    name: "Sony WH-1000XM5 Wireless Headphones",
    category: "women",
    price: 399.99,
    discountPrice: 349.99,
    brand: "Sony",
    stock: 8,
    shortDescription: "Industry-leading noise cancellation headphones.",
    description:
      "Sony WH-1000XM5 wireless headphones feature our best noise cancellation technology with Auto NC Optimizer and 30-hour battery life.",
    image: "/images/wo.jpg",
    rating: 4.9,
    status: "sale",
    tags: ["premium", "noise-cancelling", "long-battery"],
    colors: ["black", "silver"],
    sku: "SN-WHXM5-005"
  },
  {
    id: 6,
    name: "Under Armour Sportstyle T-Shirt",
    category: "kids",
    price: 34.99,
    brand: "Under Armour",
    stock: 0,
    shortDescription: "Comfortable and stylish sports t-shirt.",
    description:
      "UA Sportstyle T-Shirt made with UA Tech fabric that's lightweight, breathable, and quick-drying for all-day comfort.",
    image: "/images/kids.webp",
    rating: 4.2,
    status: "default",
    tags: ["casual", "sports", "quick-dry"],
    colors: ["gray", "blue", "green"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    sku: "UA-SST-006"
  },
  {
    id: 7,
    name: "Puma RS-X Sneakers",
    category: "others",
    price: 89.99,
    discountPrice: 67.49,
    brand: "Puma",
    stock: 18,
    shortDescription: "Bold and futuristic street-style sneakers.",
    description:
      "Puma RS-X sneakers combine retro style with modern comfort. Features RS (Running System) technology for enhanced cushioning.",
    image: "/images/puma.avif",
    rating: 4.4,
    status: "hot",
    tags: ["streetwear", "retro", "comfort"],
    colors: ["black/red", "white/blue", "gray/orange"],
    sizes: ["7", "8", "9", "10", "11"],
    sku: "PU-RSX-007"
  },
  {
    id: 8,
    name: "Bose QuietComfort Earbuds II",
    category: "others",
    price: 279.99,
    brand: "Bose",
    stock: 15,
    shortDescription: "Premium earbuds with best-in-class noise cancellation.",
    description:
      "Bose QuietComfort Earbuds II feature CustomTune technology that optimizes noise cancellation and sound for your ears in real time.",
    image: "/images/shoes.jpg",
    rating: 4.6,
    status: "new",
    tags: ["premium", "noise-cancelling", "custom-fit"],
    colors: ["black", "white"],
    sku: "BS-QCE2-008"
  }
];





export const DataList = [
  {
    title: "Free Shipping",
    description: "Free shipping on orders over K5000",
    icon: Truck,
  },
  {
    title: "Free Return",
    description: "Easy returns on orders over K1000",
    icon: GitCompareArrows,
  },
  {
    title: "Money Back Guarantee",
    description: "100% money-back guarantee",
    icon: ShieldCheck,
  },
  {
    title: "Customer Support",
    description: "24/7 quality customer support",
    icon: Headset,
  },
];

export const blogs: BlogType[] = [
  {
    id: 1,
    title: "Top 10 Fashion Trends for 2025",
    slug: "top-10-fashion-trends-2025",
    excerpt: "Discover the hottest fashion trends this year and how to style them effortlessly.",
    author: "Royd Nyambe",
    date: "2025-12-01",
    image: "/images/blog-1.avif",
    category: "Fashion",
    tags: ["fashion", "trends", "style"],
  },
  {
    id: 2,
    title: "How to Care for Your Suits",
    slug: "how-to-care-for-your-suits",
    excerpt: "Learn professional tips to maintain your suits, keep them crisp and lasting longer.",
    author: "Jane Doe",
    date: "2025-11-25",
    image: "/images/blog4.jpg",
    category: "Fashion Tips",
    tags: ["suits", "care", "maintenance"],
  },
  {
    id: 3,
    title: "The Ultimate Guide to Men’s Accessories",
    slug: "ultimate-guide-to-mens-accessories",
    excerpt: "Upgrade your style by mastering the use of belts, watches, and other accessories.",
    author: "John Smith",
    date: "2025-11-20",
    image: "/images/blog3.avif",
    category: "Accessories",
    tags: ["accessories", "men", "style"],
  },
  {
    id: 4,
    title: "Women’s Wardrobe Essentials for Every Season",
    slug: "womens-wardrobe-essentials",
    excerpt: "Build a timeless wardrobe with these essential pieces for women.",
    author: "Emily Brown",
    date: "2025-11-15",
    image: "/images/blog2.avif",
    category: "Fashion",
    tags: ["women", "wardrobe", "style"],
  },
];



