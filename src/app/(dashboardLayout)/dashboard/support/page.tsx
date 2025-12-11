"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

const SupportPage = () => {
    return (
        <div className="p-4 grid gap-6 md:grid-cols-2">
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold mb-2">Help & Support</h1>
                    <p className="text-muted-foreground">Have a question? We're here to help.</p>
                </div>

                <div className="space-y-4">
                    <Card>
                        <CardContent className="p-6 flex items-center gap-4">
                            <Mail className="h-6 w-6 text-primary" />
                            <div>
                                <p className="font-medium">Email Us</p>
                                <p className="text-sm text-muted-foreground">support@diznary.com</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6 flex items-center gap-4">
                            <Phone className="h-6 w-6 text-primary" />
                            <div>
                                <p className="font-medium">Call Us</p>
                                <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="p-6 flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-primary" />
                            <div>
                                <p className="font-medium">Visit Us</p>
                                <p className="text-sm text-muted-foreground">123 Agency St, Creative City</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Send us a Message</CardTitle>
                    <CardDescription>We'll get back to you as soon as possible.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                            <Input id="subject" placeholder="How can we help?" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium">Message</label>
                            <Textarea id="message" placeholder="Describe your issue..." className="min-h-[120px]" />
                        </div>
                        <Button className="w-full">Send Message</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default SupportPage;
