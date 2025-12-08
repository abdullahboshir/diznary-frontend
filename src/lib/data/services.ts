
import { Palette, Share2, Code, Layout, Globe, Search, Database, Smartphone, PenTool, BarChart } from "lucide-react";

export const servicesData: Record<string, any> = {
    "graphics": {
        title: "Graphics Design & Branding",
        subtitle: "We craft visual identities that resonate and leave a lasting impression.",
        description: "Our design team brings your brand to life with stunning visuals, from logos to full brand identity systems. We focus on creativity and strategic thinking to ensure your brand stands out.",
        icon: Palette,
        features: [
            { title: "Logo Design", description: "Unique and memorable logos that represent your brand essence.", icon: PenTool },
            { title: "Brand Identity", description: "Complete visual systems including typography, color palettes, and guidelines.", icon: Layout },
            { title: "Print Design", description: "Business cards, brochures, flyers, and packaging design.", icon: Share2 },
            { title: "UI/UX Design", description: "User-friendly interfaces for web and mobile applications.", icon: Smartphone },
        ],
        pricing: [
            { plan: "Starter", price: "$299", features: ["Logo Design", "Business Card", "3 Revisions"] },
            { plan: "Pro", price: "$599", features: ["Logo & Brand Identity", "Social Media Kit", "Unlimited Revisions"] },
            { plan: "Enterprise", price: "Custom", features: ["Full Brand Strategy", "UI/UX Design", "Priority Support"] },
        ]
    },
    "digital-marketing": {
        title: "Digital Marketing",
        subtitle: "Drive traffic, generate leads, and grow your business online.",
        description: "We use data-driven strategies to increase your online visibility and engage your target audience. From SEO to social media, we cover all aspects of digital marketing.",
        icon: Share2,
        features: [
            { title: "SEO Optimization", description: "Rank higher on search engines and attract organic traffic.", icon: Search },
            { title: "Social Media Marketing", description: "Manage and grow your presence on Facebook, Instagram, LinkedIn, etc.", icon: Share2 },
            { title: "PPC Advertising", description: "Targeted ad campaigns on Google and Social Media for instant results.", icon: BarChart },
            { title: "Content Strategy", description: "Engaging content that drives conversions and builds authority.", icon: PenTool },
        ],
        pricing: [
            { plan: "Basic", price: "$499/mo", features: ["SEO Audit", "Social Media Management (2 platforms)", "Monthly Report"] },
            { plan: "Growth", price: "$999/mo", features: ["Advanced SEO", "PPC Management", "Content Creation", "Weekly Report"] },
            { plan: "Scale", price: "Custom", features: ["Full Funnel Strategy", "Dedicated Account Manager", "24/7 Support"] },
        ]
    },
    "web-development": {
        title: "Web Development",
        subtitle: "Robust, scalable, and high-performance websites and applications.",
        description: "Our engineering team builds pixel-perfect websites and powerful web applications using the latest technologies like Next.js, Node.js, and Tailwind CSS.",
        icon: Code,
        features: [
            { title: "Full-Stack Development", description: "End-to-end solutions using MERN stack and Next.js.", icon: Database },
            { title: "Custom Web Apps", description: "Tailored applications to solve your specific business problems.", icon: Globe },
            { title: "API Development", description: "Secure and scalable RESTful and GraphQL APIs.", icon: Code },
            { title: "E-commerce Solutions", description: "Online stores with secure payment gateways and inventory management.", icon: Layout },
        ],
        pricing: [
            { plan: "Landing Page", price: "$500", features: ["One Page", "Responsive", "SEO Friendly", "Contact Form"] },
            { plan: "Business Site", price: "$1200", features: ["5-10 Pages", "CMS Integration", "Blog System", "Analytics"] },
            { plan: "Web App", price: "Custom", features: ["Custom Functionality", "Database Integration", "Auth System", "API Integration"] },
        ]
    }
};
