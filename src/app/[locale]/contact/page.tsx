import { ContactForm } from "@/components/forms/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="pt-20 bg-slate-50 min-h-screen">
            <section className="bg-slate-900 py-20 text-center text-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Hablemos de su Proyecto</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Estamos listos para ayudarle a transformar la experiencia tecnológica de su hotel.
                    </p>
                </div>
            </section>

            <section className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-10">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">Información de Contacto</h2>
                            <p className="text-slate-600 mb-8">
                                Complete el formulario o contáctenos directamente a través de nuestros canales oficiales.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Email</h3>
                                        <p className="text-slate-600">contacto@deltatechcl.com</p>
                                        <p className="text-slate-600">ventas@deltatechcl.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Teléfono</h3>
                                        <p className="text-slate-600">+56 2 2345 6789</p>
                                        <p className="text-slate-500 text-sm mt-1">Lunes a Viernes, 9:00 - 18:00</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Oficinas</h3>
                                        <p className="text-slate-600">Av. Providencia 1234, Of. 505</p>
                                        <p className="text-slate-600">Providencia, Santiago, Chile</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Clock size={20} className="text-blue-500" />
                                Tiempos de Respuesta
                            </h3>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li>• Ventas: Menos de 4 horas hábiles.</li>
                                <li>• Soporte Crítico: Inmediato (SLA contract).</li>
                                <li>• Soporte General: 24 horas.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <ContactForm />
                    </div>
                </div>
            </section>
        </div>
    );
}
