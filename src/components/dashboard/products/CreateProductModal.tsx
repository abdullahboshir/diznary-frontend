"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import FormWrapper from "@/components/form/FormWrapper";
import { useState } from "react";
import { createProduct } from "@/services/product/productService";
import Swal from "sweetalert2";

interface CreateProductModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

const CATEGORIES = [
    "Graphics Design",
    "Digital",
    "Web Development",
];

export function CreateProductModal({
    open,
    onOpenChange,
    onSuccess,
}: CreateProductModalProps) {
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data: any) => {
        try {
            setIsLoading(true);
            // Ensure price is a number
            const payload = { ...data, price: Number(data.price) };

            const res = await createProduct(payload);

            // Axios response structure usually needs checking, here assuming direct data or checking status
            // You might need to adjust based on your axiosInstance response interceptor

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "Product created successfully",
                timer: 1500,
                showConfirmButton: false,
            });
            onSuccess();
            onOpenChange(false);
        } catch (error: any) {
            console.error(error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error?.message || "Failed to create product",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create New Product</DialogTitle>
                    <DialogDescription>
                        Add a new product to your catalog.
                    </DialogDescription>
                </DialogHeader>
                <FormWrapper onSubmit={onSubmit}>
                    <div className="grid gap-4 py-4">
                        <InputField
                            name="name"
                            label="Product Name"
                            placeholder="e.g. Logo Design"
                            type="text"
                        />
                        <InputField
                            name="description"
                            label="Description"
                            placeholder="Product details..."
                            type="text"
                        />
                        <InputField
                            name="price"
                            label="Price"
                            placeholder="99.99"
                            type="number"
                        />

                        {/* Simple Select for Category - for now using basic select inside, 
                ideally should use a Select component compatible with RHF or InputField if it supports it 
            */}
                        {/* Category Select */}
                        <SelectField
                            name="category"
                            label="Category"
                            options={CATEGORIES}
                            placeholder="Select a Category"
                        />

                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? "Creating..." : "Create Product"}
                        </Button>
                    </DialogFooter>
                </FormWrapper>
            </DialogContent>
        </Dialog>
    );
}
