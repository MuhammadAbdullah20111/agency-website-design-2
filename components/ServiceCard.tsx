"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    index: number;
}

export default function ServiceCard({
    title,
    description,
    icon: Icon,
    index,
}: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center mb-4 group-hover:border-primary/50 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">
                    {title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                    {description}
                </p>
            </div>
        </motion.div>
    );
}
