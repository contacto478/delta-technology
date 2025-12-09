"use client";

import { motion } from "framer-motion";
import { Clock, TrendingUp, ShieldCheck, Smile } from "lucide-react";

const kpis = [
    {
        id: 1,
        label: "Despliegue Promedio",
        value: "2 Semanas",
        icon: Clock,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
    },
    {
        id: 2,
        label: "Satisfacción Huésped",
        value: "+35%",
        icon: Smile,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
    },
    {
        id: 3,
        label: "Reducción Tickets",
        value: "-40%",
        icon: TrendingUp,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
    },
    {
        id: 4,
        label: "Uptime Garantizado",
        value: "99.9%",
        icon: ShieldCheck,
        color: "text-purple-500",
        bg: "bg-purple-500/10"
    }
];

export const KPITiles = () => {
    return (
        <section className="container mx-auto px-4 -mt-10 relative z-30">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map((kpi, index) => (
                    <motion.div
                        key={kpi.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-4 hover:shadow-xl transition-shadow"
                    >
                        <div className={`p-3 rounded-lg ${kpi.bg} ${kpi.color}`}>
                            <kpi.icon size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{kpi.value}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{kpi.label}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default KPITiles;
