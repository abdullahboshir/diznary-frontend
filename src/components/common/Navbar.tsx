"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";
import logo from "../../../public/images/logo.png";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Shop", href: "/shop" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent mx-auto max-w-[1920px]",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md shadow-sm border-border/50 py-2"
                    : "bg-transparent py-3"
            )}
        >
            <div className="container relative mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 z-50">
                    <Image
                        src={logo}
                        alt="Diznary Logo"
                        width={150}
                        height={40}
                        className="w-auto h-8 md:h-10 object-contain"
                    />
                </Link>

                {/* Desktop Nav - Absolute Centered */}
                <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary relative group",
                                pathname === item.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {item.name}
                            {(item.name === "Services" || item.name === "Shop") && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rounded-full animate-bounce" />
                            )}
                            {pathname === item.href && (
                                <motion.span
                                    layoutId="underline"
                                    className="absolute left-0 top-full block h-[2px] w-full bg-primary mt-1"
                                />
                            )}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Button asChild variant="ghost" className="rounded-full px-6 font-semibold hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild variant="default" className="rounded-full px-6 font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">
                        <Link href="/quote">Get a Quote</Link>
                    </Button>
                </div>

                <div className="flex items-center gap-4 md:hidden">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-foreground"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border"
                    >
                        <div className="container px-4 py-6 flex flex-col gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        "text-lg font-medium py-2 border-b border-border/50",
                                        pathname === item.href ? "text-primary" : "text-muted-foreground"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-4 flex flex-col gap-3">
                                <Button asChild className="w-full justify-center rounded-full" size="lg">
                                    <Link href="/quote" onClick={() => setIsMobileMenuOpen(false)}>Get a Quote</Link>
                                </Button>
                                <div className="flex justify-center gap-4 mt-2">
                                    <Link href="/login" className="text-sm text-muted-foreground hover:text-primary underline">Login</Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
