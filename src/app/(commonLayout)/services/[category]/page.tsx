"use client";

import { notFound, useParams } from "next/navigation";
import { servicesData } from "@/lib/data/services";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ServicePage() {
    const params = useParams();
    const category = params.category as string;
    const service = servicesData[category];

    if (!service) {
        return notFound();
    }

    const Icon = service.icon;

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-24 lg:py-32 overflow-visible bg-background">
                <div className="container px-4 md:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8">
                            <Icon size={18} />
                            <span>{service.title}</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 text-foreground">
                            {service.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
                            {service.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Button size="lg" className="rounded-full text-lg px-10 h-14" asChild>
                                <Link href="/quote">Get Started</Link>
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full text-lg px-10 h-14 hover:bg-muted" asChild>
                                <Link href="/portfolio">Our Work</Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
                {/* Subtle Background Gradient */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />
            </section>

            {/* Description & Features */}
            <section className="py-16 md:py-24">
                <div className="container px-4 md:px-6">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-3xl font-bold mb-6">Why Choose Our {service.title}?</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                                {service.description}
                            </p>
                            <Button variant="link" className="p-0 h-auto text-primary font-semibold text-lg gap-2">
                                Learn more about our process <ArrowRight size={18} />
                            </Button>
                        </motion.div>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {service.features.map((feature: any, index: number) => {
                                const FeatureIcon = feature.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="p-6 rounded-2xl border border-border bg-card/50 hover:bg-card hover:shadow-lg transition-all"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                                            <FeatureIcon size={24} />
                                        </div>
                                        <h3 className="font-semibold text-xl mb-2">{feature.title}</h3>
                                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Preview */}
            <section className="py-16 md:py-24 bg-muted/30">
                <div className="container px-4 md:px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold mb-4">Transparent Pricing</h2>
                        <p className="text-muted-foreground">Choose a plan that fits your needs. We offer flexible packages for businesses of all sizes.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {service.pricing.map((plan: any, index: number) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={cn(
                                    "p-8 rounded-3xl border bg-card flex flex-col",
                                    index === 1 ? "border-primary shadow-xl ring-1 ring-primary relative" : "border-border"
                                )}
                            >
                                {index === 1 && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className="font-bold text-2xl mb-2">{plan.plan}</h3>
                                <div className="text-3xl font-bold mb-6 text-primary">{plan.price}</div>
                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feat: string, i: number) => (
                                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                            <Check size={18} className="text-primary shrink-0 mt-0.5" />
                                            <span className="text-sm">{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button className={cn("w-full rounded-full", index === 1 ? "default" : "outline")}>
                                    Start Project
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 md:py-32">
                <div className="container px-4 md:px-6">
                    <div className="bg-primary rounded-[2.5rem] p-8 md:p-16 text-center text-primary-foreground relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 to-transparent pointer-events-none" />
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to Elevate Your Brand?</h2>
                        <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-8 relative z-10">
                            Let's collaborate to build something extraordinary. Contact us today for a free consultation.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                            <Button size="lg" variant="secondary" className="rounded-full px-8 text-primary font-bold" asChild>
                                <Link href="/contact">Contact Us</Link>
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full px-8 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10" asChild>
                                <Link href="/quote">Get a Quote</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
