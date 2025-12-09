"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link } from "@/navigation";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface FeatureSectionProps {
    id: string;
    title: string;
    description: string;
    features: string[];
    image: string; // URL
    imageAlt: string;
    reversed?: boolean;
    color?: string; // Tailwind text color class
    ctaText?: string;
    ctaLink?: string;
}

export const FeatureSection = ({
    id,
    title,
    description,
    features,
    image,
    imageAlt,
    reversed = false,
    color = "text-blue-600",
    ctaText = "Más información",
    ctaLink = "/contact"
}: FeatureSectionProps) => {
    return (
        <section id={id} className="py-24 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className={cn("flex flex-col lg:flex-row items-center gap-12 lg:gap-20", reversed && "lg:flex-row-reverse")}>

                    {/* Content */}
                    <div className="flex-1 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: reversed ? 50 : -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                                {title}
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                                {description}
                            </p>

                            <ul className="space-y-4 mb-8">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <div className={cn("mt-1 p-1 rounded-full bg-slate-100 dark:bg-slate-800", color)}>
                                            <Check size={16} strokeWidth={3} />
                                        </div>
                                        <span className="text-slate-700 dark:text-slate-300 font-medium">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <Button asChild size="lg" className={cn("rounded-full px-8 text-white", color.replace('text-', 'bg-'))}>
                                <Link href={ctaLink}>
                                    {ctaText}
                                </Link>
                            </Button>
                        </motion.div>
                    </div>

                    {/* Image */}
                    <div className="flex-1 w-full relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video lg:aspect-square bg-slate-200">
                                {/* Image Placeholder */}
                                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
