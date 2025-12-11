"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getUserInfo } from "@/services/auth/authService";

const ProfilePage = () => {
    const userInfo = getUserInfo() as any;

    // Fallback if no user info
    const user = userInfo || {
        email: "user@example.com",
        role: "User",
    };

    return (
        <div className="p-4 max-w-2xl mx-auto cursor-pointer">
            <Card>
                <CardHeader>
                    <CardTitle>My Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex flex-col items-center gap-4">
                        <Avatar className="h-24 w-24">
                            <AvatarImage src="/avatar.png" alt="Profile" />
                            <AvatarFallback className="text-2xl">
                                {user.email?.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className="text-center">
                            <h2 className="text-xl font-semibold capitalize">{user.role}</h2>
                            <p className="text-muted-foreground">{user.email}</p>
                        </div>
                    </div>

                    <div className="grid gap-4 mt-6">
                        <div className="p-4  rounded-lg border">
                            <p className="text-sm font-medium text-muted-foreground">User ID</p>
                            <p className="font-mono text-sm">{user.userId || user.sub || "N/A"}</p>
                        </div>
                        <div className="p-4 rounded-lg border">
                            <p className="text-sm font-medium text-muted-foreground">Role</p>
                            <p className="capitalize">{user.role}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default ProfilePage;
