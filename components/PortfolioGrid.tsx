"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
    {
        id: 1,
        title: "Neon Cybercity",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1555679427-1f6dfcce943b?q=80&w=800&auto=format&fit=crop",
        size: "large"
    },
    {
        id: 2,
        title: "Futuristic Fintech",
        category: "UI/UX Design",
        image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=800&auto=format&fit=crop",
        size: "small"
    },
    {
        id: 3,
        title: "AI Dashboard",
        category: "App Development",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
        size: "medium"
    },
    {
        id: 4,
        title: "Crypto Exchange",
        category: "Web 3.0",
        image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=800&auto=format&fit=crop",
        size: "medium"
    },
    {
        id: 5,
        title: "Holo Gaming",
        category: "Immersive Tech",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
        size: "large"
    },
    {
        id: 6,
        title: "Eco Tech",
        category: "Sustainability",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
        size: "small"
    },
];

export default function PortfolioGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
            {projects.map((project, index) => (
                <motion.div
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`relative group rounded-xl overflow-hidden border border-white/10 hover:border-primary/50 transition-colors cursor-pointer ${project.size === "large" ? "md:row-span-2" : ""
                        } ${project.size === "medium" ? "md:col-span-1" : ""}`}
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                    <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="text-primary text-xs font-bold tracking-wider uppercase mb-2 block">
                            {project.category}
                        </span>
                        <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
