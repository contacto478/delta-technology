"use client";

import { motion } from "framer-motion";

// Placeholder logos - replace with actual SVGs or Images
const clients = [
    { name: "Marriott", color: "bg-red-600" },
    { name: "Hilton", color: "bg-blue-600" },
    { name: "Accor", color: "bg-amber-600" },
    { name: "Hyatt", color: "bg-indigo-600" },
    { name: "Wyndham", color: "bg-cyan-600" },
    { name: "IHG", color: "bg-orange-600" }
];

export const ClientsPreview = () => {
    return (
        <section className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
            <div className="container mx-auto px-4 text-center">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-10">
                    Trusted by industry leaders across Latin America
                </p>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {clients.map((client, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.1 }}
                            className="flex items-center gap-2"
                        >
                            {/* Placeholder Logo Box */}
                            <div className={`w-8 h-8 rounded-md ${client.color} opacity-80`} />
                            <span className="text-xl font-bold text-slate-800 dark:text-slate-300">
                                {client.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientsPreview;
