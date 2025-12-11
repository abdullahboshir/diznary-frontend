"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getAllOrders, updateOrder } from '@/services/orders/ordersService';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { format } from 'date-fns';
import { getUserInfo } from '@/services/auth/authService';
import { Button } from '@/components/ui/button';

interface Order {
    _id: string;
    userId: string;
    totalAmount: number;
    status: string;
    createdAt: string;
}

const OrdersPage = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [userRole, setUserRole] = useState<string>("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await getAllOrders();
            // Standardized response expected: { success: true, data: [...] }
            const data = res.data?.data || res.data || [];
            setOrders(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
            toast.error("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const userInfo = getUserInfo();
        setUserRole(userInfo?.role || "");
        fetchOrders();
    }, []);

    const handleApprove = async (id: string) => {
        try {
            await updateOrder(id, { status: 'COMPLETED' });
            toast.success("Order approved successfully");
            fetchOrders(); // Refresh list to show new status
        } catch (error) {
            console.error("Failed to approve order:", error);
            toast.error("Failed to approve order");
        }
    };

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Orders</h2>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                </CardHeader>
                <CardContent>
                    {orders.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">No orders found.</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Order ID</TableHead>
                                    <TableHead>Total Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date</TableHead>
                                    {userRole === 'admin' && <TableHead>Action</TableHead>}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.map((order) => (
                                    <TableRow key={order._id}>
                                        <TableCell className="font-medium">{order._id}</TableCell>
                                        <TableCell>${order.totalAmount}</TableCell>
                                        <TableCell>{order.status}</TableCell>
                                        <TableCell>{format(new Date(order.createdAt), 'MMM dd, yyyy')}</TableCell>
                                        {userRole === 'admin' && (
                                            <TableCell>
                                                {order.status !== 'COMPLETED' && (
                                                    <Button size="sm" onClick={() => handleApprove(order._id)}>
                                                        Approve
                                                    </Button>
                                                )}
                                            </TableCell>
                                        )}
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

export default OrdersPage;
