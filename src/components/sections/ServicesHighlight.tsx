"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tv, Wifi, MessageSquare, MonitorPlay } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@/navigation";

const services = [
    {
        icon: Tv,
        title: "Viggo SmartTV",
        description: "Experiencia de TV interactiva personalizada. Menús intuitivos, integración PMS y contenido premium para sus huéspedes.",
        href: "/hospitality#viggo",
        color: "text-blue-500"
    },
    {
        icon: Wifi,
        title: "WiFi & Networks",
        description: "Infraestructura de red robusta y WiFi de alta densidad. Conectividad garantizada para eventos y habitaciones.",
        href: "/services",
        color: "text-emerald-500"
    },
    {
        icon: MessageSquare,
        title: "Hotelinking",
        description: "Automatización de marketing y fidelización. Capture datos reales y aumente las reservas directas.",
        href: "/hospitality#hotelinking",
        color: "text-indigo-500"
    },
    {
        icon: MonitorPlay,
        title: "Nowsignage",
        description: "Cartelería digital en la nube. Gestione pantallas en lobby, restaurantes y áreas comunes desde un solo lugar.",
        href: "/hospitality#nowsignage",
        color: "text-purple-500"
    }
];

export const ServicesHighlight = () => {
    return (
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Soluciones Integrales para Hoteles
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Tecnología diseñada para optimizar la operación y sorprender a sus huéspedes desde el check-in hasta el check-out.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <Link key={index} href={service.href}>
                            <motion.div
                                whileHover={{ y: -5 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-shadow border-slate-200 dark:border-slate-800">
                                    <CardHeader>
                                        <service.icon size={40} className={`mb-4 ${service.color}`} />
                                        <CardTitle className="text-xl">{service.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-base leading-relaxed">
                                            {service.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesHighlight;
