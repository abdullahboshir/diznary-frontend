// components/sections/PricingSection.tsx
import { PenTool, Brush, Zap, Crown } from "lucide-react";
import PricingCard from "@/components/cards/PricingCard";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Swal from "sweetalert2";
import { isLoggedIn } from "@/services/auth/authService";
import { createOrder } from "@/services/orders/ordersService";
import { getFromLocalStorage } from "@/utils/localStorage";
import { jwtDecode } from "jwt-decode";

const brandingPackages = [
  {
    title: "Starter Logo",
    description: "Perfect for startups and small businesses",
    price: "299",
    originalPrice: "399",
    duration: "one-time",
    icon: PenTool,
    features: [
      { text: "2 Initial Logo Concepts", included: true },
      { text: "2 Revision Rounds", included: true },
      { text: "Source File (AI, EPS)", included: true },
      { text: "PNG & JPEG Files", included: true },
      { text: "Social Media Kit", included: false },
      { text: "Brand Guidelines", included: false },
      { text: "Stationery Design", included: false },
      { text: "Priority Support", included: false },
    ],
    buttonText: "Start Project",
  },
  {
    title: "Brand Identity",
    description: "Complete branding solution for growing businesses",
    price: "799",
    originalPrice: "999",
    duration: "one-time",
    icon: Crown,
    popular: true,
    features: [
      { text: "4 Initial Logo Concepts", included: true },
      { text: "Unlimited Revisions", included: true },
      { text: "Source File (AI, EPS)", included: true },
      { text: "PNG & JPEG Files", included: true },
      { text: "Social Media Kit", included: true },
      { text: "Basic Brand Guidelines", included: true },
      { text: "Business Card Design", included: true },
      { text: "Priority Support", included: true },
    ],
    buttonText: "Get Brand Identity",
  },
  {
    title: "Enterprise Branding",
    description: "Full-scale branding for established companies",
    price: "1499",
    originalPrice: "1899",
    duration: "one-time",
    icon: Zap,
    features: [
      { text: "6+ Initial Logo Concepts", included: true },
      { text: "Unlimited Revisions", included: true },
      { text: "Source File (AI, EPS)", included: true },
      { text: "PNG & JPEG Files", included: true },
      { text: "Complete Social Media Kit", included: true },
      { text: "Comprehensive Brand Guidelines", included: true },
      { text: "Full Stationery Suite", included: true },
      { text: "24/7 Priority Support", included: true },
    ],
    buttonText: "Contact Sales",
  },
];

const PricingSection = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSelectPackage = async (pkg: any) => {
    if (!isLoggedIn()) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to continue with your purchase.",
        showCancelButton: true,
        confirmButtonText: "Login Now",
      }).then((result) => {
        if (result.isConfirmed) {
          router.push("/login");
        }
      });
      return;
    }

    try {
      setLoading(true);
      // Construct order data
      const orderData = {
        userId: "user-id-placeholder", // Should be handled by backend from token, but sending if needed or backend extracts from token
        totalAmount: parseFloat(pkg.price),
        items: [
          {
            productId: pkg.title, // Using title as ID for now or map to real IDs
            quantity: 1,
            price: parseFloat(pkg.price)
          }
        ]
      };

      // backend extracts userId from token usually, but we might need to handle it.
      // Assuming backend extracts from token or we need to pass it.
      // Based on backend implementation: userId: data.userId

      // We need to get userId from token in frontend if backend expects it in body.
      // Let's assume backend extracts from token for now or we decode token.

      // actually backend orders.service.ts uses: userId: data.userId. 
      // So we must send userId.
      const accessToken = getFromLocalStorage();
      let userId = "";
      if (accessToken) {
        const decoded: any = jwtDecode(accessToken);
        userId = decoded.sub || decoded.userId;
      }

      await createOrder({ ...orderData, userId });

      Swal.fire({
        icon: "success",
        title: "Order Created!",
        text: "Redirecting to your orders...",
        timer: 1500,
        showConfirmButton: false,
      });

      router.push("/dashboard/orders");

    } catch (error: any) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong creating your order.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex justify-center items-center py-16 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
            Logo & Branding Packages
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Choose the perfect package to build your brand identity.
            All packages include source files and commercial usage rights.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto ">
          {brandingPackages.map((pkg, index) => (
            <PricingCard
              key={index}
              title={pkg.title}
              description={pkg.description}
              price={pkg.price}
              originalPrice={pkg.originalPrice}
              duration={pkg.duration}
              features={pkg.features}
              popular={pkg.popular}
              icon={pkg.icon}
              buttonText={pkg.buttonText}
              onSelect={() => handleSelectPackage(pkg)}
            />
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-400">
            Need a custom package?{" "}
            <a href="#contact" className="text-blue-400 font-medium hover:underline hover:text-blue-300 transition-colors">
              Contact us for a tailored solution
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;