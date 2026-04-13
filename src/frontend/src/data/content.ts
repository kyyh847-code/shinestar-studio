import type {
  Celebrity,
  ContactInfo,
  FAQItem,
  Review,
  Service,
  WhyChooseItem,
} from "../types";

export const contactInfo: ContactInfo = {
  studioName: "ShineStar Makeup Studio & Academy",
  tagline: "Where Beauty Meets Artistry",
  address:
    "2, 1st Floor, Main 100, 137/5, Futa St, Block B, Sant Nagar, Burari, Delhi, 110084",
  phone: "08076615435",
  instagram: "@shinestar_richa_priya",
  email: "shinestar.makeup@gmail.com",
  mapUrl: "https://maps.google.com/?q=Sant+Nagar+Burari+Delhi",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.9!2d77.2!3d28.73!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSant+Nagar%2C+Burari%2C+Delhi!5e0!3m2!1sen!2sin!4v1",
  hours: "Mon–Sun: 9 AM – 8 PM",
};

export const services: Service[] = [
  {
    id: "bridal",
    title: "Bridal Makeup",
    description:
      "Transform into the most radiant version of yourself on your most special day. Our signature bridal looks blend traditional artistry with modern glamour.",
    duration: "3–5 Hours",
    price: "Starting ₹8,000",
    icon: "💍",
    features: [
      "Pre-bridal consultation",
      "Trial session included",
      "HD & airbrush finish",
      "Long-lasting formula",
    ],
    image: "/assets/bridal-makeup.png",
  },
  {
    id: "party",
    title: "Party Makeup",
    description:
      "Dazzle at every occasion — sangeet, reception, festival, or corporate event. Bold, gorgeous looks tailored to your style.",
    duration: "1–2 Hours",
    price: "Starting ₹2,500",
    icon: "✨",
    features: [
      "Custom look consultation",
      "Skin prep & primer",
      "Glam or natural finish",
      "Touch-up kit",
    ],
    image: "/assets/pink-bridal.png",
  },
  {
    id: "hd",
    title: "HD & Airbrush Makeup",
    description:
      "Flawless skin perfection. Our HD and airbrush techniques create a camera-ready finish that photographs beautifully.",
    duration: "2–3 Hours",
    price: "Starting ₹5,000",
    icon: "📸",
    features: [
      "Airbrush foundation",
      "HD contouring",
      "Photo & video ready",
      "Lightweight long wear",
    ],
    image: "/assets/champagne-lehenga.png",
  },
  {
    id: "hair",
    title: "Bridal Hair Styling",
    description:
      "From intricate traditional updos to flowing modern styles — our hair artists create looks that complement your makeup perfectly.",
    duration: "1–3 Hours",
    price: "Starting ₹3,000",
    icon: "👑",
    features: [
      "Updo & open hairstyles",
      "Hair extensions available",
      "Flower & accessory styling",
      "Humidity proof finish",
    ],
    image: "/assets/red-lehenga.png",
  },
  {
    id: "academy",
    title: "Makeup Academy",
    description:
      "Professional makeup courses for aspiring artists. Learn from industry veterans who have worked with Bollywood's finest.",
    duration: "15–45 Days",
    price: "Starting ₹15,000",
    icon: "🎓",
    features: [
      "Basic to advanced courses",
      "Celebrity styling techniques",
      "Kit & certificate included",
      "Job placement support",
    ],
    image: "/assets/studio-team.png",
  },
  {
    id: "prebridal",
    title: "Pre-Bridal Package",
    description:
      "A luxurious skin and beauty preparation journey before your big day. Facials, cleanup, waxing & more — all curated for bridal glow.",
    duration: "Multiple Sessions",
    price: "Starting ₹12,000",
    icon: "🌸",
    features: [
      "Skin analysis & care plan",
      "Glow facials",
      "Threading & waxing",
      "Nail care & mehendi",
    ],
    image: "/assets/maroon-bridal.png",
  },
];

export const celebrities: Celebrity[] = [
  {
    id: "celeb1",
    name: "Divya Khosla Kumar",
    profession: "Bollywood Actress & Director",
    quote:
      "Richa and Priya's artistry is unmatched. They understand exactly what a camera needs — the glow, the precision, the staying power. I trust ShineStar for every important shoot.",
  },
  {
    id: "celeb2",
    name: "Mahima Singh",
    profession: "Television Actress – Sony & Star Plus",
    quote:
      "When I need to look my absolute best under studio lights, I only call ShineStar. They've elevated my look for dozens of episodes and music videos.",
  },
  {
    id: "celeb3",
    name: "Neha Dhupia",
    profession: "Bollywood Actress & Model",
    quote:
      "The skill, the warmth, and the professionalism at ShineStar is truly world-class. A rare studio where artistry and kindness meet.",
  },
  {
    id: "celeb4",
    name: "Shweta Tiwari",
    profession: "Television Star – Colors TV",
    quote:
      "ShineStar is my go-to studio for award nights and special appearances. Richa & Priya's eye for detail is extraordinary.",
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Priyanka Sharma",
    location: "Rohini, Delhi",
    rating: 5,
    text: "Meri shaadi ke din ShineStar ne mujhe ek sapne ki tarah sundaar banaya. Didi ne itni mehnat ki aur makeup 12 ghante tak bilkul fresh raha. Bahut bahut shukriya! 😍",
    service: "Bridal Makeup",
    date: "March 2024",
    avatar: "PS",
  },
  {
    id: "r2",
    name: "Sunita Agarwal",
    location: "Pitampura, Delhi",
    rating: 5,
    text: "Academy course karke meri life badal gayi! Richa ma'am and Priya ma'am ne itna zyada sikhaya — ab main khud makeup artist hoon. Best decision of my life!",
    service: "Makeup Academy",
    date: "February 2024",
    avatar: "SA",
  },
  {
    id: "r3",
    name: "Kavya Mehta",
    location: "Noida",
    rating: 5,
    text: "Sangeet makeup ekdum perfect tha! Log puchh rahe the ki itna sundar makeup kisne kiya. Photos mein toh alag hi chamak aa gayi. Thank you ShineStar! ✨",
    service: "Party Makeup",
    date: "January 2024",
    avatar: "KM",
  },
  {
    id: "r4",
    name: "Reena Gupta",
    location: "Civil Lines, Delhi",
    rating: 5,
    text: "Pre-bridal package liya tha 3 mahine pehle se — skin toh ekdum glow kar rahi thi wedding pe. HD makeup itna flawless tha, camera pe ekdum perfect lag rahi thi.",
    service: "Pre-Bridal + HD Makeup",
    date: "December 2023",
    avatar: "RG",
  },
  {
    id: "r5",
    name: "Anjali Singh",
    location: "Burari, Delhi",
    rating: 5,
    text: "Ghar ke paas hi itna achha studio mila, yaqeen nahi hota! Priya didi ne meri dulhan wali saheli ka makeup banaya tha — sab dekhte reh gaye. Super professional and loving team!",
    service: "Bridal Makeup",
    date: "November 2023",
    avatar: "AS",
  },
  {
    id: "r6",
    name: "Deepika Verma",
    location: "Model Town, Delhi",
    rating: 5,
    text: "Reception makeup ke liye gaye the. Richa didi ne meri baat suni, meri skin ko samjha aur ek aisi look di jo main hamesha yaad rakhungi. Outstanding!",
    service: "Party Makeup",
    date: "October 2023",
    avatar: "DV",
  },
  {
    id: "r7",
    name: "Nisha Yadav",
    location: "Shalimar Bagh, Delhi",
    rating: 5,
    text: "Airbrush makeup try kiya pehli baar — bilkul second skin jaisa feel hua! 8 ghante baad bhi makeup utna hi fresh tha. Definitely ShineStar is the best in Delhi!",
    service: "HD & Airbrush Makeup",
    date: "September 2023",
    avatar: "NY",
  },
  {
    id: "r8",
    name: "Pooja Chaudhary",
    location: "Bawana, Delhi",
    rating: 5,
    text: "Celebrity artists se seekhna ek alag hi anubhav hai. ShineStar Academy ne mujhe confidence diya ki main bhi professional kar sakti hoon. Course content ekdum advanced hai!",
    service: "Makeup Academy",
    date: "August 2023",
    avatar: "PC",
  },
];

export const faqs: FAQItem[] = [
  {
    id: "f1",
    question: "How far in advance should I book bridal makeup?",
    answer:
      "We recommend booking at least 3–6 months in advance for bridal packages, especially for peak wedding seasons (October–February). Popular dates get reserved quickly! Contact us early to secure your date.",
    category: "Booking",
  },
  {
    id: "f2",
    question: "Do you offer a trial session before the wedding?",
    answer:
      "Absolutely! A trial session is included with all bridal packages. We suggest doing the trial 1–2 months before the wedding to finalize the look, test the products on your skin, and ensure you love every detail.",
    category: "Services",
  },
  {
    id: "f3",
    question: "Can you travel to the venue for bridal makeup?",
    answer:
      "Yes, we offer home and venue services throughout Delhi-NCR. Travel charges apply based on the distance. We come fully equipped with professional lighting and all premium products.",
    category: "Services",
  },
  {
    id: "f4",
    question: "Which products do you use? Are they skin-friendly?",
    answer:
      "We exclusively use premium international and Indian brands — MAC, Huda Beauty, Charlotte Tilbury, Kay Beauty, and more. All products are dermatologically tested. We offer patch tests on request for sensitive skin.",
    category: "Products",
  },
  {
    id: "f5",
    question: "Do you also work with Bollywood and TV celebrities?",
    answer:
      "Yes! Our founders Richa and Priya have extensive experience working with Bollywood actresses, TV stars, and prominent public figures. This expertise directly benefits every client who walks through our doors.",
    category: "Celebrity Work",
  },
  {
    id: "f6",
    question: "What courses does your Makeup Academy offer?",
    answer:
      "We offer Basic, Advanced, and Professional courses ranging from 15 to 45 days. Curriculum covers bridal, HD, airbrush, editorial, and celebrity makeup. Certificates are provided, and we support placement for graduates.",
    category: "Academy",
  },
  {
    id: "f7",
    question: "How long does bridal makeup typically last?",
    answer:
      "Our bridal makeup is designed to last 12–16 hours using setting sprays and long-wear products. The HD and airbrush techniques are particularly durable, keeping you photo-ready from the ceremony through the reception.",
    category: "Services",
  },
  {
    id: "f8",
    question: "What are your studio hours and how can I book?",
    answer:
      "The studio is open Monday to Sunday, 9 AM – 8 PM. You can book via phone (08076615435), Instagram DM (@shinestar_richa_priya), or by visiting us at Sant Nagar, Burari, Delhi. We're always happy to discuss packages!",
    category: "Booking",
  },
];

export const whyChooseUs: WhyChooseItem[] = [
  {
    id: "w1",
    icon: "💄",
    title: "Celebrity-Proven Artistry",
    description:
      "Our founders Richa & Priya have worked with Bollywood stars, TV personalities, and top models. That elite expertise transforms every bridal look.",
    stat: "50+",
    statLabel: "Celebrities Served",
  },
  {
    id: "w2",
    icon: "👰",
    title: "500+ Happy Brides",
    description:
      "Over 500 brides have trusted us for their most important day. Each look is customized, refined, and perfected through professional consultation.",
    stat: "500+",
    statLabel: "Brides Made Beautiful",
  },
  {
    id: "w3",
    icon: "⭐",
    title: "10+ Years of Mastery",
    description:
      "A decade of hands-on experience across bridal, editorial, HD, and celebrity makeup. Our expertise is earned, not claimed.",
    stat: "10+",
    statLabel: "Years Experience",
  },
  {
    id: "w4",
    icon: "🎓",
    title: "Certified & Trained Artists",
    description:
      "Both founders hold international certifications and continuously upgrade techniques with global masterclasses and industry workshops.",
    stat: "100%",
    statLabel: "Certified Artists",
  },
  {
    id: "w5",
    icon: "✨",
    title: "Premium Products Only",
    description:
      "We use only high-end, skin-safe products — MAC, Charlotte Tilbury, Huda Beauty and more. Your skin health is as important as your look.",
    stat: "25+",
    statLabel: "Premium Brands Used",
  },
  {
    id: "w6",
    icon: "📍",
    title: "Delhi's Most Trusted Studio",
    description:
      "Conveniently located in Burari, Delhi — serving clients across Delhi-NCR with home and venue visits available throughout the region.",
    stat: "5★",
    statLabel: "Average Rating",
  },
];
