"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { CreateProductModal } from '@/components/dashboard/products/CreateProductModal';
import { PaymentModal } from '@/components/dashboard/products/PaymentModal';
import { getAllProducts } from '@/services/product/productService';

const ProductsPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProductForPayment, setSelectedProductForPayment] = useState<any | null>(null);
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await getAllProducts();
            // Expected response structure: { success: true, data: [...] } or just [...]
            // Adjust based on your backend response wrapper. 
            // My backend returns direct array from service methods usually, or NestJS {data: ...}
            // Assuming response.data if axios, and then whatever structure. 
            // Let's assume axios returns { data: ... }
            if (res?.data) {
                setProducts(res.data);
            }
        } catch (error) {
            console.error("Failed to fetch products", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold tracking-tight">Products</h2>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" /> Add Product
                </Button>
            </div>

            <CreateProductModal
                open={isModalOpen}
                onOpenChange={setIsModalOpen}
                onSuccess={fetchProducts}
            />

            <PaymentModal
                open={!!selectedProductForPayment}
                onOpenChange={(open) => !open && setSelectedProductForPayment(null)}
                amount={selectedProductForPayment?.price || 0}
                productName={selectedProductForPayment?.name || ""}
            />

            <Card>
                <CardHeader>
                    <CardTitle>Product List</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Category</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Price</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {loading && (
                                    <tr>
                                        <td colSpan={5} className="p-4 text-center">Loading...</td>
                                    </tr>
                                )}
                                {!loading && products.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-4 text-center">No products found.</td>
                                    </tr>
                                )}
                                {products.map((product) => (
                                    <tr key={product._id || product.id} className="border-b transition-colors hover:bg-muted/50">
                                        <td className="p-4 align-middle font-medium">{product.name}</td>
                                        <td className="p-4 align-middle">{product.category}</td>
                                        <td className="p-4 align-middle">${product.price}</td>
                                        <td className="p-4 align-middle">{product.isActive ? 'Active' : 'Draft'}</td>
                                        <td className="p-4 align-middle space-x-2">
                                            <Button variant="outline" size="sm">Edit</Button>
                                            <Button size="sm" onClick={() => setSelectedProductForPayment(product)}>Buy Now</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default ProductsPage;
