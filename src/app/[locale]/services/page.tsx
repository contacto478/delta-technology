import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { servicesData } from "@/data/services";

export default function ServicesPage() {
    return (
        <div className="pt-20">
            <section className="bg-slate-900 py-20 text-center text-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Servicios Tecnológicos</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Infraestructura robusta y soporte experto para mantener su operación siempre conectada.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-slate-50 dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicesData.map((service, index) => (
                            <Card key={index} className="hover:shadow-lg transition-shadow border-slate-200 dark:border-slate-800">
                                <CardHeader>
                                    <div className={`p-3 w-fit rounded-lg bg-slate-100 dark:bg-slate-800 mb-4 ${service.color}`}>
                                        <service.icon size={32} />
                                    </div>
                                    <CardTitle className="text-xl">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base">
                                        {service.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
