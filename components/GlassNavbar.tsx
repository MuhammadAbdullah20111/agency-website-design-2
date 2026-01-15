"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function GlassNavbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-black/40 backdrop-blur-md border-b border-white/10 py-3"
                    : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter">
                    BRAND<span className="text-primary">URE</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link
                        href="#services"
                        className="text-sm font-medium hover:text-primary transition-colors hover:shadow-[0_0_20px_rgba(var(--primary),0.5)]"
                    >
                        Services
                    </Link>
                    <Link
                        href="#portfolio"
                        className="text-sm font-medium hover:text-primary transition-colors"
                    >
                        Work
                    </Link>
                    <Link
                        href="#about"
                        className="text-sm font-medium hover:text-primary transition-colors"
                    >
                        Agency
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="#contact">
                        <Button
                            variant="outline"
                            className="border-primary/50 text-primary hover:bg-primary hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(0,255,0,0.2)]"
                        >
                            Start Project
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.header>
    );
}
