"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BadgeDollarSign, Package, ShoppingCart, Users, User } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { getUserInfo } from '@/services/auth/authService';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
    const [role, setRole] = useState<string>("");
    const [userName, setUserName] = useState<string>("");

    useEffect(() => {
        const userInfo = getUserInfo();
        if (userInfo) {
            setRole(userInfo.role);
            // Assuming userInfo has email or some identifier, we can use that for name if name isn't there
            setUserName(userInfo.email?.split('@')[0] || "User");
        }
    }, []);

    const adminStats = [
        {
            title: "Total Revenue",
            value: "$45,231.89",
            icon: BadgeDollarSign,
            color: "text-green-600"
        },
        {
            title: "Total Orders",
            value: "+2350",
            icon: ShoppingCart,
            color: "text-blue-600"
        },
        {
            title: "Products",
            value: "+12,234",
            icon: Package,
            color: "text-orange-600"
        },
        {
            title: "Total Users",
            value: "+573",
            icon: Users,
            color: "text-purple-600"
        }
    ];

    if (role === 'customer') {
        return (
            <div className="p-8 space-y-8">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <div className="grid gap-4 md:grid-cols-1">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-xl font-medium">
                                Welcome back, {userName}!
                            </CardTitle>
                            <User className="h-6 w-6 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mt-2">
                                You are logged in as a customer. From your dashboard you can view your <Link href="/dashboard/orders" className="text-primary hover:underline">recent orders</Link>, manage your <Link href="/dashboard/profile" className="text-primary hover:underline">shipping and billing addresses</Link>, and <Link href="/dashboard/change-password" className="text-primary hover:underline">edit your password and account details</Link>.
                            </p>
                            <div className="mt-6 flex gap-4">
                                <Link href="/dashboard/orders">
                                    <Button>My Orders</Button>
                                </Link>
                                <Link href="/">
                                    <Button variant="outline">Continue Shopping</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {adminStats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                +20.1% from last month
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Revenue</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        {/* Placeholder for Chart */}
                        <div className="h-[200px] w-full bg-slate-100 flex items-center justify-center rounded-md">
                            <span className="text-muted-foreground">Chart Area</span>
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Sales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {/* Mock Recent Sales */}
                            <div className="flex items-center">
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Olivia Martin</p>
                                    <p className="text-sm text-muted-foreground">olivia.martin@email.com</p>
                                </div>
                                <div className="ml-auto font-medium">+$1,999.00</div>
                            </div>
                            <div className="flex items-center">
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Jackson Lee</p>
                                    <p className="text-sm text-muted-foreground">jackson.lee@email.com</p>
                                </div>
                                <div className="ml-auto font-medium">+$39.00</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;