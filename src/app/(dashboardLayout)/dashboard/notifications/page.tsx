"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";

const NotificationsPage = () => {
    const notifications = [
        {
            id: 1,
            title: "Welcome to Diznary",
            description: "Get started by exploring our products and services.",
            time: "2 hours ago",
            read: false,
        },
        {
            id: 2,
            title: "System Update",
            description: "We have updated our dashboard navigation for better experience.",
            time: "1 day ago",
            read: true,
        },
    ];

    return (
        <div className="p-4 space-y-4">
            <h1 className="text-2xl font-bold flex items-center gap-2">
                <Bell className="h-6 w-6" /> Notifications
            </h1>

            <div className="space-y-3">
                {notifications.map((note) => (
                    <Card key={note.id} className={note.read ? "opacity-70" : "border-primary/50"}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg font-medium flex justify-between">
                                {note.title}
                                <span className="text-xs font-normal text-muted-foreground">{note.time}</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{note.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default NotificationsPage;
