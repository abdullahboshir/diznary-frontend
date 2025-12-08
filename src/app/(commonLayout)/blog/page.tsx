"use client";

import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/data/blog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Hero */}
            <section className="py-20 md:py-32 bg-muted/30 mb-16">
                <div className="container px-4 md:px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
                    >
                        Insights & News
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-muted-foreground max-w-2xl mx-auto"
                    >
                        Latest updates, industry trends, and expert advice from our team.
                    </motion.p>
                </div>
            </section>

            {/* Blog Grid */}
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow border-border">
                                <div className="relative h-48 w-full overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                </div>
                                <CardHeader className="space-y-2">
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <Badge variant="secondary" className="font-medium">
                                            {post.category}
                                        </Badge>
                                        <div className="flex items-center gap-1">
                                            <Calendar size={12} />
                                            <span>{post.date}</span>
                                        </div>
                                    </div>
                                    <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors block">
                                        <h3 className="font-bold text-xl leading-snug">{post.title}</h3>
                                    </Link>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground text-sm line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                </CardContent>
                                <CardFooter className="mt-auto pt-0 flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <User size={14} />
                                        <span>{post.author}</span>
                                    </div>
                                    <Button variant="ghost" size="sm" className="gap-2 text-primary hover:text-primary" asChild>
                                        <Link href={`/blog/${post.slug}`}>Read More <ArrowRight size={16} /></Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Newsletter CTA */}
                <section className="mt-24 py-16 bg-primary rounded-3xl text-primary-foreground text-center px-4">
                    <div className="max-w-2xl mx-auto space-y-6">
                        <h2 className="text-3xl font-bold">Subscribe to our Newsletter</h2>
                        <p className="text-primary-foreground/80">Get the latest insights and trends delivered directly to your inbox. No spam, just value.</p>
                        <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-3 rounded-full bg-white text-foreground flex-1 outline-none focus:ring-2 focus:ring-primary-foreground/50 border-0"
                            />
                            <Button variant="secondary" size="lg" className="rounded-full px-8 font-bold text-primary">Subscribe</Button>
                        </form>
                    </div>
                </section>
            </div>
        </div>
    );
}
