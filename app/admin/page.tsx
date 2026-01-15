"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Plus, Save, Trash2, Search } from "lucide-react";

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState("inquiries");
    const [isLoading, setIsLoading] = useState(false);

    // Mock data for display purposes
    const inquiries = [
        { id: 1, name: "Alice Smith", email: "alice@example.com", message: "Interested in a website redesign.", date: "2024-05-15" },
        { id: 2, name: "Bob Jones", email: "bob@tech.com", message: "Need a custom mobile app.", date: "2024-05-14" },
    ];

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                        <p className="text-muted-foreground">Manage your agency content and inquiries.</p>
                    </div>
                    <Button variant="outline">Logout</Button>
                </div>

                <Tabs defaultValue="inquiries" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
                        <TabsTrigger value="blog">Blog Posts</TabsTrigger>
                        <TabsTrigger value="services">Services</TabsTrigger>
                    </TabsList>

                    <TabsContent value="inquiries" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Recent Inquiries</CardTitle>
                                <CardDescription>
                                    View and manage messages from the contact form.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2">
                                        <Search className="w-4 h-4 text-muted-foreground" />
                                        <Input placeholder="Search inquiries..." className="max-w-sm" />
                                    </div>

                                    <div className="rounded-md border">
                                        <div className="grid grid-cols-12 gap-4 p-4 border-b font-medium bg-muted/50">
                                            <div className="col-span-3">Name</div>
                                            <div className="col-span-3">Email</div>
                                            <div className="col-span-4">Message</div>
                                            <div className="col-span-2">Date</div>
                                        </div>
                                        {inquiries.map((inquiry) => (
                                            <div key={inquiry.id} className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 hover:bg-muted/10 transition-colors items-center">
                                                <div className="col-span-3 font-medium">{inquiry.name}</div>
                                                <div className="col-span-3 text-muted-foreground">{inquiry.email}</div>
                                                <div className="col-span-4 truncate">{inquiry.message}</div>
                                                <div className="col-span-2 text-sm text-muted-foreground">{inquiry.date}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="blog" className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold">Blog Posts</h2>
                            <Button><Plus className="mr-2 h-4 w-4" /> New Post</Button>
                        </div>
                        <Card>
                            <CardContent className="p-8 text-center text-muted-foreground">
                                No blog posts found. Create one to get started.
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="services" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Manage Services</CardTitle>
                                <CardDescription>
                                    Update service descriptions and titles.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Mock Service Editor */}
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="p-4 rounded-lg border bg-card text-card-foreground shadow-sm">
                                        <div className="space-y-2">
                                            <Label>Service Title</Label>
                                            <Input defaultValue="Web Development" />
                                        </div>
                                        <div className="space-y-2 mt-4">
                                            <Label>Description</Label>
                                            <Textarea defaultValue="High-performance web applications built with Next.js..." />
                                        </div>
                                        <Button size="sm" className="mt-4"><Save className="mr-2 h-4 w-4" /> Save</Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
