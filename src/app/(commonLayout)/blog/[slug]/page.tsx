"use client";

import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data/blog";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function BlogPostPage() {
    const params = useParams();
    const slug = params.slug as string;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        return notFound();
    }

    return (
        <article className="min-h-screen bg-background pb-20">
            <div className="container max-w-4xl mx-auto px-4 md:px-6 pt-12">
                <Button variant="ghost" className="mb-8 gap-2 hover:text-primary" asChild>
                    <Link href="/blog"><ArrowLeft size={16} /> Back to Blog</Link>
                </Button>

                <div className="space-y-4 text-center mb-12">
                    <Badge className="mb-4">{post.category}</Badge>
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight">{post.title}</h1>
                    <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm">
                        <div className="flex items-center gap-2">
                            <User size={16} />
                            <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>{post.date}</span>
                        </div>
                    </div>
                </div>

                <div className="aspect-video relative rounded-3xl overflow-hidden mb-12 border border-border">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        priority
                        className="object-cover"
                    />
                </div>

                <div className="prose prose-lg dark:prose-invert max-w-none mx-auto">
                    <p className="lead text-xl text-muted-foreground mb-8 font-medium">{post.excerpt}</p>
                    <div className="space-y-6 text-foreground/90 leading-relaxed">
                        {/* Simulating rich content */}
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <h2>Why This Matters</h2>
                        <p>
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                        <blockquote>
                            "Design is not just what it looks like and feels like. Design is how it works." - Steve Jobs
                        </blockquote>
                        <p>
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                        </p>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-border flex justify-between items-center">
                    <p className="font-bold text-lg">Share this article</p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" className="rounded-full">
                            <Share2 size={18} />
                        </Button>
                    </div>
                </div>

            </div>
        </article>
    );
}
