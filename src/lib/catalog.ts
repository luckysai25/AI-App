import type { CategoryId } from "@/lib/site";

export interface Product {
  id: string;
  name: string;
  hindi_name: string;
  category: CategoryId;
  category_label: string;
  description: string;
  benefits: string[];
  pack_sizes: string[];
  tag: string;
  image_url: string;
  featured: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
  badge: string;
}

const unsplash = (pid: string) => `https://images.unsplash.com/${pid}?q=80&w=900&auto=format&fit=crop`;

export const PRODUCTS: Product[] = [
	{
		id: "himalayan-pink-rock-salt",
		name: "SluQ Himalayan Pink Rock Salt",
		hindi_name: "Sendha Namak",
		category: "salts",
		category_label: "Rock & Mineral Salts",
		description: "Our newest launch under the SluQ label — 100% pure and natural unrefined Himalayan pink rock salt, rich in minerals and natural electrolytes, with no additives or preservatives.",
		benefits: [
			"100% pure & natural, no additives or preservatives",
			"Rich in minerals with natural electrolytes",
			"Premium quality fasting & culinary grade salt"
		],
		pack_sizes: [
			"100g",
			"250g",
			"500g",
			"1kg",
			"50kg Bulk"
		],
		tag: "New Launch",
		image_url: "/images/products/himalayan-pink-rock-salt.png",
		featured: true
	},
	{
		id: "black-salt",
		name: "Black Salt",
		hindi_name: "Kala Namak",
		category: "salts",
		category_label: "Rock & Mineral Salts",
		description: "Aromatic volcanic rock salt with a distinctive pungent sulfurous flavor, essential for chaats, chutneys, and Ayurvedic digestion.",
		benefits: [
			"Aids digestive health",
			"Rich in iron and natural minerals",
			"Signature Indian street food taste"
		],
		pack_sizes: [
			"100g",
			"250g",
			"500g",
			"1kg",
			"Bulk 25kg"
		],
		tag: "Ayurvedic Grade",
		image_url: unsplash("photo-1641661548431-87172338d58c"),
		featured: false
	},
	{
		id: "garam-masala",
		name: "Special Garam Masala",
		hindi_name: "Garam Masala",
		category: "blended-masalas",
		category_label: "Blended Masalas",
		description: "Royal blend of slow-roasted whole aromatic spices ground to perfection for deep warmth and authentic Indian curries.",
		benefits: [
			"Contains cloves, cardamom, cinnamon, mace & nutmeg",
			"Slow-roasted for rich aroma",
			"Zero fillers"
		],
		pack_sizes: [
			"50g",
			"100g",
			"200g",
			"500g",
			"1kg"
		],
		tag: "Signature Recipe",
		image_url: "/images/products/garam-masala.jpg",
		featured: true
	},
	{
		id: "dhaniya-powder",
		name: "Pure Dhaniya Powder",
		hindi_name: "Coriander Powder",
		category: "ground-powders",
		category_label: "Ground Powders",
		description: "Cold-ground coriander seeds with high essential oil retention, providing fresh citrusy aroma and rich curry base.",
		benefits: [
			"Lush green whole seeds selected",
			"Cold ground to lock freshness",
			"High dietary fiber"
		],
		pack_sizes: [
			"100g",
			"200g",
			"500g",
			"1kg"
		],
		tag: "Purity Tested",
		image_url: "/images/products/dhaniya-powder.jpg",
		featured: true
	},
	{
		id: "red-mirchi-powder",
		name: "Red Mirchi Powder",
		hindi_name: "Lal Mirch Powder",
		category: "ground-powders",
		category_label: "Ground Powders",
		description: "Vibrant and pungent red chili powder crafted from sun-dried premium chillies for balanced heat and deep natural color.",
		benefits: [
			"Stemless select chillies",
			"No artificial colors or Sudan dyes",
			"Rich in natural Capsaicin"
		],
		pack_sizes: [
			"100g",
			"200g",
			"500g",
			"1kg",
			"Bulk Bags"
		],
		tag: "Zero Color Added",
		image_url: "/images/products/red-mirchi-powder.jpg",
		featured: true
	},
	{
		id: "haldi-powder",
		name: "Pure Haldi Powder",
		hindi_name: "Turmeric Powder",
		category: "ground-powders",
		category_label: "Ground Powders",
		description: "High-curcumin golden turmeric powder ground from select Salem/Waigaon finger roots for high antioxidant and healing properties.",
		benefits: [
			"Guaranteed high curcumin content (3.5%+)",
			"Golden yellow natural hue",
			"Immunity and flavor powerhouse"
		],
		pack_sizes: [
			"100g",
			"250g",
			"500g",
			"1kg"
		],
		tag: "High Curcumin",
		image_url: "/images/products/haldi-powder.jpg",
		featured: true
	},
	{
		id: "kali-mirch-powder",
		name: "Kali Mirch Powder",
		hindi_name: "Black Pepper Powder",
		category: "ground-powders",
		category_label: "Ground Powders",
		description: "Malabar black pepper berries finely pulverized to deliver pungent heat and distinct peppery notes.",
		benefits: [
			"Grade-1 Malabar peppercorns",
			"Rich in piperine",
			"Sharp instant aroma"
		],
		pack_sizes: [
			"50g",
			"100g",
			"250g",
			"500g"
		],
		tag: "Premium Grade",
		image_url: unsplash("photo-1649951806971-ad0e00408773"),
		featured: false
	},
	{
		id: "chole-masala",
		name: "Amritsari Chole Masala",
		hindi_name: "Chole Masala",
		category: "blended-masalas",
		category_label: "Blended Masalas",
		description: "Authentic North-Indian blend with anardana, amchur, and roasted spices for tangy, dark, and rich chickpea curries.",
		benefits: [
			"Contains wild dried pomegranate seeds",
			"Authentic Punjabi recipe balance",
			"No MSG or artificial preservatives"
		],
		pack_sizes: [
			"50g",
			"100g",
			"200g",
			"500g"
		],
		tag: "Authentic Taste",
		image_url: unsplash("photo-1771541897176-44a3e01dc484"),
		featured: false
	},
	{
		id: "chaat-masala",
		name: "Zesty Chaat Masala",
		hindi_name: "Chaat Masala",
		category: "blended-masalas",
		category_label: "Blended Masalas",
		description: "The quintessential street-food seasoning blend of amchur, cumin, black salt, and asafoetida.",
		benefits: [
			"Instant flavor booster for fruits & snacks",
			"Digestive spices balanced",
			"Tangy & spicy punch"
		],
		pack_sizes: [
			"50g",
			"100g",
			"200g",
			"500g"
		],
		tag: "Street-Food Special",
		image_url: unsplash("photo-1785107743014-6cf50aa8e169"),
		featured: false
	},
	{
		id: "chicken-masala",
		name: "Royal Chicken Masala",
		hindi_name: "Chicken Masala",
		category: "blended-masalas",
		category_label: "Blended Masalas",
		description: "Specially crafted blend of heavy roasted spices that infuse deep savory richness into chicken curries and marinades.",
		benefits: [
			"Perfect balance of whole cloves & cinnamon",
			"Enhances natural gravy thickness",
			"Great for roasts and curries"
		],
		pack_sizes: [
			"50g",
			"100g",
			"200g",
			"500g",
			"1kg"
		],
		tag: "Chef's Choice",
		image_url: unsplash("photo-1591272216626-b09e38519371"),
		featured: false
	},
	{
		id: "sabji-masala",
		name: "Everyday Sabji Masala",
		hindi_name: "Kitchen King / Sabji Masala",
		category: "blended-masalas",
		category_label: "Blended Masalas",
		description: "All-purpose vegetarian curry spice mix that transforms everyday vegetable preparations into aromatic feasts.",
		benefits: [
			"Versatile mix of 18 spices",
			"Balanced coriander-cumin base",
			"Daily home cooking essential"
		],
		pack_sizes: [
			"50g",
			"100g",
			"200g",
			"500g"
		],
		tag: "Everyday Essential",
		image_url: unsplash("photo-1506368249639-73a05d6f6488"),
		featured: false
	},
	{
		id: "biryani-masala",
		name: "Shahi Biryani Masala",
		hindi_name: "Biryani Masala",
		category: "blended-masalas",
		category_label: "Blended Masalas",
		description: "Exquisite Mughlai style blend with whole star anise, royal cumin, cardamom pods, and saffron-infused notes.",
		benefits: [
			"Dum biryani aroma enhancer",
			"Intact coarse fragrant spices",
			"Restaurant quality at home"
		],
		pack_sizes: [
			"50g",
			"100g",
			"200g",
			"500g"
		],
		tag: "Royal Blend",
		image_url: unsplash("photo-1601379758962-cadba22b1e3a"),
		featured: false
	},
	{
		id: "rajma-masala",
		name: "Kashmiri Rajma Masala",
		hindi_name: "Rajma Masala",
		category: "blended-masalas",
		category_label: "Blended Masalas",
		description: "Rich and hearty spice formulation tailored for slow-simmered red kidney beans in tomato gravy.",
		benefits: [
			"Infused with kasuri methi & ginger",
			"Deep savory comfort notes",
			"Authentic home style"
		],
		pack_sizes: [
			"50g",
			"100g",
			"200g",
			"500g"
		],
		tag: "North Indian Favorite",
		image_url: unsplash("photo-1608464154448-3b14cda2e878"),
		featured: false
	},
	{
		id: "cumin-seeds",
		name: "Whole Cumin Seeds",
		hindi_name: "Jeera Seeds",
		category: "whole-spices",
		category_label: "Whole Spices (Seeds)",
		description: "Cleaned, machine-sorted Gujarat whole cumin seeds with bold earthy flavor and high volatile oil content.",
		benefits: [
			"99.5% machine sorted purity",
			"High aroma on tempering",
			"Naturally sun-dried"
		],
		pack_sizes: [
			"100g",
			"250g",
			"500g",
			"1kg",
			"Bulk 25kg"
		],
		tag: "Machine Sorted 99.5%",
		image_url: unsplash("photo-1587493053604-f943541023aa"),
		featured: true
	},
	{
		id: "ajwain-seeds",
		name: "Select Ajwain Seeds",
		hindi_name: "Carom Seeds",
		category: "whole-spices",
		category_label: "Whole Spices (Seeds)",
		description: "Aromatic and pungent carom seeds essential for doughs, fritters, pickling, and Ayurvedic home remedies.",
		benefits: [
			"Rich in Thymol for digestion",
			"Bold aroma and crisp crunch",
			"Zero stone/dust impurities"
		],
		pack_sizes: [
			"100g",
			"250g",
			"500g",
			"1kg"
		],
		tag: "High Thymol",
		image_url: unsplash("photo-1600791102844-208e695205f6"),
		featured: false
	},
	{
		id: "cloves-seeds",
		name: "Handpicked Whole Cloves",
		hindi_name: "Laung",
		category: "whole-spices",
		category_label: "Whole Spices (Seeds)",
		description: "Premium whole cloves with unbroken crown heads, rich in natural Eugenol oil for maximum fragrance.",
		benefits: [
			"Head-intact premium grade",
			"Intense warmth and sweet-spicy aroma",
			"Natural oral & digestive aid"
		],
		pack_sizes: [
			"50g",
			"100g",
			"250g",
			"500g"
		],
		tag: "Full Crown Cloves",
		image_url: unsplash("photo-1727911583982-f3a5b2e2912a"),
		featured: false
	}
];
export const TESTIMONIALS: Testimonial[] = [
	{
		id: 1,
		name: "Rajesh Singhania",
		role: "Procurement Head, Spice Garden Restaurant Chain",
		location: "Mumbai, Maharashtra",
		rating: 5,
		text: "Trimurti's Garam Masala and Himalayan Rock Salt have become our kitchen standard across 12 outlets. The consistency in aroma and lack of artificial color gives our curries genuine authentic flavor.",
		badge: "Verified Wholesale Partner"
	},
	{
		id: 2,
		name: "Meenakshi Kulkarni",
		role: "Home Chef & Culinary Instructor",
		location: "Pune, Maharashtra",
		rating: 5,
		text: "The freshness of their Dhaniya and Turmeric powder is unmatched. You can immediately smell the essential oils when opening the pack. Truly farm-to-table quality.",
		badge: "Retail Customer"
	},
	{
		id: 3,
		name: "Arvind Patel",
		role: "Owner, Patel Groceries & Exports",
		location: "Navi Mumbai",
		rating: 5,
		text: "We order bulk cumin seeds, cloves, and blended masalas regularly. Timely dispatch from their Sakinaka unit, hygienic tamper-proof packing, and professional support every single time.",
		badge: "B2B Distributor"
	},
	{
		id: 4,
		name: "Sunita Aggarwal",
		role: "Catering Director, Shubh Vivah Events",
		location: "Thane, Maharashtra",
		rating: 5,
		text: "Their Shahi Biryani Masala and Chole Masala save us hours of prep while delivering that royal banquet richness our clients rave about. Highly recommended!",
		badge: "Catering Partner"
	}
];

