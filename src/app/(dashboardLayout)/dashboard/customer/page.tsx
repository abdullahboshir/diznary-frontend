"use client";

import React, { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllCustomers } from "@/services/customer/customerService";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Customer {
    _id: string;
    name: string;
    email?: string; // Optional if not populated in backend
    contactNo?: string;
    userId?: string;
}

const CustomersPage = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const res = await getAllCustomers();
                if (res.data) {
                    setCustomers(res.data);
                }
            } catch (error) {
                console.error("Failed to fetch customers:", error);
                toast.error("Failed to load customers");
            } finally {
                setLoading(false);
            }
        };

        fetchCustomers();
    }, []);

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    return (
        <div className="p-4 space-y-4">
            <h1 className="text-2xl font-bold">Customers</h1>
            <Card>
                <CardHeader>
                    <CardTitle>All Customers</CardTitle>
                </CardHeader>
                <CardContent>
                    {customers.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">No customers found.</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {customers.map((customer) => (
                                    <TableRow key={customer._id}>
                                        <TableCell className="font-medium">{customer.name}</TableCell>
                                        <TableCell>{customer.email || "N/A"}</TableCell>
                                        <TableCell>{customer.contactNo || "N/A"}</TableCell>
                                        <TableCell className="text-right">
                                            {/* Add Edit/Delete buttons or View Details here */}
                                            <span className="text-muted-foreground text-xs">View</span>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default CustomersPage;