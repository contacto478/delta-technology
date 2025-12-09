import { Link } from "@/navigation";
import { Logo } from "@/components/ui/logo";
import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="space-y-4">
                        <Logo className="text-white" />
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Expert technology solutions for the hospitality industry. Elevating guest experience through innovation.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Solutions</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/hospitality#viggo" className="hover:text-blue-400 transition-colors">Viggo SmartTV</Link></li>
                            <li><Link href="/hospitality#zapping" className="hover:text-blue-400 transition-colors">Zapping TV</Link></li>
                            <li><Link href="/hospitality#hotelinking" className="hover:text-blue-400 transition-colors">Hotelinking</Link></li>
                            <li><Link href="/hospitality#nowsignage" className="hover:text-blue-400 transition-colors">Nowsignage</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
                            <li><Link href="/cases" className="hover:text-blue-400 transition-colors">Success Stories</Link></li>
                            <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Contact</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-blue-500" />
                                <a href="mailto:contact@deltatech.cl" className="hover:text-white">contact@deltatech.cl</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-blue-500" />
                                <span>+56 9 1234 5678</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={18} className="text-blue-500" />
                                <span>Santiago, Chile</span>
                            </li>
                        </ul>
                        <div className="flex gap-4 mt-6">
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} Delta Technology SpA. All rights reserved.
                </div>
            </div>
        </footer>
    );
};
