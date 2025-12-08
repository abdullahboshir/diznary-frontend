"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero */}
            <section className="py-20 bg-muted/30">
                <div className="container px-4 md:px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Get in Touch
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-muted-foreground max-w-2xl mx-auto"
                    >
                        Have a project in mind or just want to say hi? We'd love to hear from you.
                    </motion.p>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div>
                                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                                <div className="space-y-6">
                                    <ContactItem icon={<MapPin className="text-primary" />} title="Visit Us" content="123 Agency Lane, Creative City, Design State 54321" />
                                    <ContactItem icon={<Phone className="text-primary" />} title="Call Us" content="+1 (555) 123-4567" />
                                    <ContactItem icon={<Mail className="text-primary" />} title="Email Us" content="hello@diznary.com" />
                                    <ContactItem icon={<Clock className="text-primary" />} title="Working Hours" content="Mon - Fri: 9am - 6pm" />
                                </div>
                            </div>

                            {/* Map */}
                            <div className="h-[300px] w-full rounded-2xl overflow-hidden border border-border bg-muted relative">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14603.220199047976!2d90.39343714902166!3d23.79011166442654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a0f4a8b7bd%3A0x6b8c9d8c9c9c9c9c!2sBanani%20Model%20Town%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1717585800000!5m2!1sen!2sbd"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                                ></iframe>
                            </div>
                        </motion.div>

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="border-border shadow-lg">
                                <CardContent className="p-8">
                                    <h2 className="text-2xl font-bold mb-2">Send us a Message</h2>
                                    <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

                                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                                                <Input id="firstName" placeholder="John" />
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                                                <Input id="lastName" placeholder="Doe" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                                            <Input id="email" type="email" placeholder="john@example.com" />
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                                            <Input id="subject" placeholder="Project Inquiry" />
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="message" className="text-sm font-medium">Message</label>
                                            <Textarea id="message" placeholder="Tell us about your project..." className="min-h-[150px]" />
                                        </div>

                                        <Button type="submit" className="w-full text-lg h-12 gap-2">
                                            Send Message <Send size={18} />
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    );
}

function ContactItem({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10 mt-1">
                {icon}
            </div>
            <div>
                <h3 className="font-semibold text-lg">{title}</h3>
                <p className="text-muted-foreground">{content}</p>
            </div>
        </div>
    );
}
