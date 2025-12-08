"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Check, ChevronLeft, ChevronRight, Palette, Share2, Code, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const serviceTypes = [
    { id: "graphics", title: "Graphics & Branding", icon: Palette },
    { id: "marketing", title: "Digital Marketing", icon: Share2 },
    { id: "web-dev", title: "Web Development", icon: Code },
];

const budgetRanges = [
    "Less than $1,000",
    "$1,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000 - $50,000",
    "More than $50,000",
];

export default function QuotePage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: "",
        projectDetails: "",
        budget: "",
        name: "",
        email: "",
        company: "",
    });

    const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    const updateField = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const isStepValid = () => {
        if (step === 1) return !!formData.service;
        if (step === 2) return !!formData.projectDetails; // Simple check
        if (step === 3) return !!formData.budget;
        return !!formData.name && !!formData.email;
    };

    return (
        <div className="min-h-screen bg-muted/20 flex items-center justify-center p-4 py-24">
            <div className="w-full max-w-3xl bg-background rounded-3xl shadow-xl border border-border overflow-hidden flex flex-col md:flex-row min-h-[600px]">
                {/* Sidebar / Progress */}
                <div className="bg-primary text-primary-foreground p-8 md:w-1/3 flex flex-col justify-between">
                    <div>
                        <Link href="/" className="font-bold text-2xl mb-8 block">Diznary.</Link>
                        <h2 className="text-3xl font-bold mb-4">Let's Build Something Amazing.</h2>
                        <p className="text-primary-foreground/80 text-sm">
                            Tell us about your project, and we'll craft a solution tailored to your needs.
                        </p>
                    </div>

                    <div className="space-y-4 my-8">
                        <StepIndicator currentStep={step} stepNumber={1} label="Service Type" />
                        <StepIndicator currentStep={step} stepNumber={2} label="Project Details" />
                        <StepIndicator currentStep={step} stepNumber={3} label="Budget & Timeline" />
                        <StepIndicator currentStep={step} stepNumber={4} label="Contact Info" />
                    </div>

                    <div className="text-xs text-primary-foreground/60">
                        © {new Date().getFullYear()} Diznary Agency
                    </div>
                </div>

                {/* Form Area */}
                <div className="flex-1 p-8 md:p-12 relative flex flex-col">
                    <div className="flex-1">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold">What are you looking for?</h3>
                                    <div className="grid gap-4">
                                        {serviceTypes.map((type) => {
                                            const Icon = type.icon;
                                            return (
                                                <div
                                                    key={type.id}
                                                    className={cn(
                                                        "cursor-pointer rounded-xl border-2 p-4 flex items-center gap-4 transition-all hover:bg-muted/50",
                                                        formData.service === type.id
                                                            ? "border-primary bg-primary/5"
                                                            : "border-border"
                                                    )}
                                                    onClick={() => updateField("service", type.id)}
                                                >
                                                    <div className={cn("p-2 rounded-full", formData.service === type.id ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                                        <Icon size={20} />
                                                    </div>
                                                    <span className="font-semibold">{type.title}</span>
                                                    {formData.service === type.id && <Check className="ml-auto text-primary" />}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold">Tell us about your project</h3>
                                    <div className="space-y-2">
                                        <Label>Project Description</Label>
                                        <Textarea
                                            placeholder="Describe your goals, target audience, and key features..."
                                            className="min-h-[200px]"
                                            value={formData.projectDetails}
                                            onChange={(e) => updateField("projectDetails", e.target.value)}
                                        />
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold">What's your budget?</h3>
                                    <div className="grid grid-cols-1 gap-3">
                                        {budgetRanges.map((range) => (
                                            <div
                                                key={range}
                                                className={cn(
                                                    "cursor-pointer rounded-xl border-2 p-4 flex items-center justify-between transition-all hover:bg-muted/50",
                                                    formData.budget === range
                                                        ? "border-primary bg-primary/5"
                                                        : "border-border"
                                                )}
                                                onClick={() => updateField("budget", range)}
                                            >
                                                <span className="font-semibold">{range}</span>
                                                {formData.budget === range && <div className="h-4 w-4 rounded-full bg-primary" />}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div
                                    key="step4"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold">Almost done!</h3>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name</Label>
                                            <Input id="name" placeholder="John Doe" value={formData.name} onChange={(e) => updateField("name", e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Work Email</Label>
                                            <Input id="email" type="email" placeholder="john@company.com" value={formData.email} onChange={(e) => updateField("email", e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="company">Company Name (Optional)</Label>
                                            <Input id="company" placeholder="Acme Inc." value={formData.company} onChange={(e) => updateField("company", e.target.value)} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
                        <Button
                            variant="ghost"
                            onClick={prevStep}
                            disabled={step === 1}
                            className="gap-2"
                        >
                            <ChevronLeft size={16} /> Back
                        </Button>

                        {step < 4 ? (
                            <Button onClick={nextStep} disabled={!isStepValid()} className="rounded-full px-8">
                                Next Step <ChevronRight size={16} className="ml-2" />
                            </Button>
                        ) : (
                            <Button size="lg" className="rounded-full px-8 bg-primary text-primary-foreground hover:bg-primary/90">
                                Submit Request <Send size={16} className="ml-2" />
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function StepIndicator({ currentStep, stepNumber, label }: { currentStep: number; stepNumber: number; label: string }) {
    const isActive = currentStep === stepNumber;
    const isCompleted = currentStep > stepNumber;

    return (
        <div className="flex items-center gap-3">
            <div
                className={cn(
                    "h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors",
                    isActive ? "bg-white text-primary border-white" : isCompleted ? "bg-primary-foreground/20 border-primary-foreground/20 text-white" : "border-primary-foreground/20 text-primary-foreground/40"
                )}
            >
                {isCompleted ? <Check size={14} /> : stepNumber}
            </div>
            <span className={cn("text-sm font-medium transition-colors", isActive ? "text-white" : "text-primary-foreground/60")}>
                {label}
            </span>
        </div>
    );
}
