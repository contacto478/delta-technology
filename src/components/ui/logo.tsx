import { Zap } from "lucide-react";

export const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={`flex items-center gap-2 font-bold text-xl tracking-tight ${className}`}>
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-1.5 rounded-lg text-white">
                <Zap size={24} fill="currentColor" />
            </div>
            <span className="text-slate-900 dark:text-white">
                Delta<span className="text-blue-600">Tech</span>
            </span>
        </div>
    );
};
