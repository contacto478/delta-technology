import Hero from "@/components/sections/Hero";
import KPITiles from "@/components/sections/KPITiles";
import ServicesHighlight from "@/components/sections/ServicesHighlight";
import ClientsPreview from "@/components/sections/ClientsPreview";

export default function Home() {
    return (
        <div className="flex flex-col gap-0 pb-0">
            <Hero />
            <KPITiles />
            <ServicesHighlight />
            <ClientsPreview />

            {/* CTA Section */}
            <section className="py-24 bg-blue-600">
                <div className="container mx-auto px-4 text-center text-white">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">¿Listo para modernizar su hotel?</h2>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                        Agenda una demostración de nuestras soluciones y descubre cómo podemos mejorar la experiencia de tus huéspedes.
                    </p>
                    <a
                        href="/contact"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-blue-600 bg-white rounded-full hover:bg-blue-50 transition-colors shadow-lg"
                    >
                        Solicitar Demo
                    </a>
                </div>
            </section>
        </div>
    );
}
