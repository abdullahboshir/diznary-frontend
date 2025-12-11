import {
  PenLine,
  MoveUpRight,
  PenTool,
  Code,
  Smartphone,
  ShoppingCart,
  Search,
  Palette,
  Megaphone,
  Cloud,
  Layout,
  BarChart3,
  Server,
  Zap,
  Users,
  Shield,
} from "lucide-react";
import ProductCard from "@/components/cards/ProductCard";

const serviceCards = [
  {
    id: 1,
    iconStart: PenLine,
    iconEnd: MoveUpRight,
    title: "Brand Identity & Logo Design",
    description: "Building brand with strong visual identities that stand out.",
    stats: "500+ Projects Done",
    statsIcon: PenTool,
  },
  {
    id: 2,
    iconStart: Code,
    iconEnd: MoveUpRight,
    title: "Web Development",
    description:
      "Creating responsive and high-performance websites and applications.",
    stats: "300+ Projects Done",
    statsIcon: Code,
  },
  {
    id: 3,
    iconStart: Smartphone,
    iconEnd: MoveUpRight,
    title: "Mobile App Development",
    description: "Building native and cross-platform mobile applications.",
    stats: "200+ Projects Done",
    statsIcon: Smartphone,
  },
  {
    id: 4,
    iconStart: ShoppingCart,
    iconEnd: MoveUpRight,
    title: "E-commerce Solutions",
    description:
      "Developing complete online store solutions with secure payment systems.",
    stats: "150+ Projects Done",
    statsIcon: ShoppingCart,
  },
  {
    id: 5,
    iconStart: Search,
    iconEnd: MoveUpRight,
    title: "SEO Optimization",
    description:
      "Improving search engine rankings and driving organic traffic.",
    stats: "400+ Projects Done",
    statsIcon: BarChart3,
  },
];

const Expertise = () => {
  return (
    <section
      id="expertise"
      className="py-0 flex justify-center items-center pb-20"
    >
      <div className="px-4 md:px-6 relative w-full">

        {/* <div
          className="absolute top-0 right-0 h-16 lg:h-20 w-3/4 lg:w-1/2 bg-black z-10 hidden rotate-180 scale-x-[1] lg:block"
          style={{ clipPath: "polygon(0 0, 75% 0, 100% 100%, 0% 100%)" }}
        >
          <div className="flex items-end justify-end gap-10 h-full pb-6 ml-16 px-12 text-gray-400/80 scale-y-[-1] scale-x-[-1]">
            <div className="flex items-center gap-2 font-semibold">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-infinity"><path d="M12 12c.9-1.2 1.8-1.7 3-1.7a3 3 0 0 1 3 3c0 1.6-1.5 3.1-3.5 3.7c-.8.2-1.7.3-2.5.3-2.5 0-4.8-.9-6.6-2.6-.9-.9-1.7-2-2-4.1" /><path d="M12 12c-.9 1.2-1.8 1.7-3 1.7a3 3 0 0 1-3-3c0-1.6 1.5-3.1 3.5-3.7.8-.2 1.7-.3 2.5-.3 2.5 0 4.8.9 6.6 2.6.9.9 1.7 2 2 4.1" /></svg>
              <span>AetherCo</span>
            </div>
            <div className="flex items-center gap-2 font-semibold">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
              <span>PulseDev</span>
            </div>
          </div>
        </div> */}

        <h1 className="text-4xl md:text-6xl font-bold mb-20 mt-16 text-center md:text-left md:ml-20 text-purple-600">Our Expertise</h1>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {serviceCards.slice(0, 2).map((card) => (
            <ProductCard
              key={card.id}
              title={card.title}
              description={card.description}
              iconStart={card.iconStart}
              iconEnd={card.iconEnd}
              stats={card.stats}
              statsIcon={card.statsIcon}
            />
          ))}
        </div>

        {/* Second Row - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceCards.slice(2, 5).map((card) => (
            <ProductCard
              key={card.id}
              title={card.title}
              description={card.description}
              iconStart={card.iconStart}
              iconEnd={card.iconEnd}
              stats={card.stats}
              statsIcon={card.statsIcon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
