"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { loadStripe } from "@stripe/stripe-js";
import {
    Elements,
    PaymentElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { createPaymentIntent } from "@/services/payment/paymentService";
import Swal from "sweetalert2";

// Replace with your actual publishable key or env variable
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_placeholder");

interface PaymentModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    amount: number;
    productName: string;
}

const CheckoutForm = ({ amount, onSuccess }: { amount: number, onSuccess: () => void }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [message, setMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setIsLoading(true);

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: window.location.origin + "/dashboard/products", // Redirect or handle success
            },
            redirect: "if_required",
        });

        if (error) {
            setMessage(error.message || "An unexpected error occurred.");
        } else {
            // Swal.fire("Success", "Payment successful!", "success"); // Let parent handle success UI if desired, or keep it
            // Keeping Swal for user feedback, but triggering parent callback
            Swal.fire("Success", "Payment successful!", "success");
            if (onSuccess) onSuccess();
        }

        setIsLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
            <PaymentElement />
            {message && <div className="text-red-500 text-sm">{message}</div>}
            <Button disabled={isLoading || !stripe || !elements} className="w-full">
                {isLoading ? "Processing..." : `Pay $${amount}`}
            </Button>
        </form>
    );
};

export function PaymentModal({ open, onOpenChange, amount, productName, onPaymentSuccess }: PaymentModalProps & { onPaymentSuccess?: () => void }) {
    const [clientSecret, setClientSecret] = useState("");

    useEffect(() => {
        if (open && amount > 0) {
            console.log("Requesting Payment Intent for amount:", amount);
            createPaymentIntent(amount).then((res: any) => {
                console.log("Payment Intent Response:", res);

                // Robustly check for client_secret in various possible locations
                let secret = res?.client_secret;
                if (!secret && res?.data?.client_secret) secret = res.data.client_secret;
                if (!secret && res?.data?.data?.client_secret) secret = res.data.data.client_secret;

                if (secret) {
                    setClientSecret(secret);
                } else {
                    console.error("Client secret not found in response", res);
                    Swal.fire("Error", "Failed to initialize payment: Invalid response from server", "error");
                }
            }).catch(err => {
                console.error("Payment Intent Error:", err);
                Swal.fire("Error", "Failed to initialize payment. Please try again.", "error");
            });
        } else if (open && amount <= 0) {
            Swal.fire("Error", "Invalid payment amount", "error");
            onOpenChange(false);
        }
    }, [open, amount]);

    const options = {
        clientSecret,
        appearance: {
            theme: 'stripe' as const,
        },
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Purchase {productName}</DialogTitle>
                    <DialogDescription>
                        Complete your payment securely with Stripe.
                    </DialogDescription>
                </DialogHeader>

                {clientSecret && (
                    <Elements options={options} stripe={stripePromise}>
                        <CheckoutForm
                            amount={amount}
                            onSuccess={() => {
                                if (onPaymentSuccess) onPaymentSuccess();
                                onOpenChange(false);
                            }}
                        />
                    </Elements>
                )}
                {!clientSecret && <div className="p-4 text-center">Loading payment details...</div>}

            </DialogContent>
        </Dialog>
    );
}
