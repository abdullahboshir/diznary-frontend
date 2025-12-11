"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Upload, Save, Image as ImageIcon, Type } from "lucide-react";
import Image from "next/image";

export default function ContentPage() {
    const [activeTab, setActiveTab] = useState<"logo" | "content">("logo");
    const [logoPreview, setLogoPreview] = useState<string | null>(null);

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Website Content</h1>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 border-b">
                <button
                    onClick={() => setActiveTab("logo")}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "logo"
                            ? "border-primary text-primary"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                >
                    <ImageIcon className="w-4 h-4" />
                    Logo
                </button>
                <button
                    onClick={() => setActiveTab("content")}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "content"
                            ? "border-primary text-primary"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                >
                    <Type className="w-4 h-4" />
                    General Content
                </button>
            </div>

            {/* Logo Content */}
            {activeTab === "logo" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Logo Settings</CardTitle>
                        <CardDescription>Update the website logo.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="logo">Upload Logo</Label>
                            <Input id="logo" type="file" accept="image/*" onChange={handleLogoChange} />
                            <p className="text-xs text-muted-foreground">Recommended size: 150x40px PNG or SVG</p>
                        </div>

                        {logoPreview && (
                            <div className="border rounded-lg p-4 bg-muted/30 w-fit">
                                <p className="text-sm font-medium mb-2">Preview:</p>
                                <div className="bg-white/50 p-4 rounded border border-dashed">
                                    <Image src={logoPreview} alt="Logo Preview" width={150} height={40} className="object-contain h-10 w-auto" />
                                </div>
                            </div>
                        )}

                        <Button className="gap-2">
                            <Upload className="w-4 h-4" />
                            Save Logo
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* General Content */}
            {activeTab === "content" && (
                <Card>
                    <CardHeader>
                        <CardTitle>General Content</CardTitle>
                        <CardDescription>Update text content across the website.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-4">
                            <div className="grid w-full gap-1.5">
                                <Label htmlFor="heroTitle">Hero Title</Label>
                                <Input id="heroTitle" placeholder="NEW DIGITAL UNIVERSE" defaultValue="NEW DIGITAL UNIVERSE" />
                            </div>

                            <div className="grid w-full gap-1.5">
                                <Label htmlFor="heroSubtitle">Hero Description</Label>
                                <Textarea
                                    id="heroSubtitle"
                                    placeholder="Enter the hero description text..."
                                    className="min-h-[100px]"
                                />
                            </div>

                            <div className="grid w-full gap-1.5">
                                <Label htmlFor="footerText">Footer Copyright</Label>
                                <Input id="footerText" placeholder="© 2024 Diznary. All rights reserved." />
                            </div>
                        </div>

                        <Button className="gap-2">
                            <Save className="w-4 h-4" />
                            Save Changes
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
