import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import type { ReactNode } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

export default function CommonLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
