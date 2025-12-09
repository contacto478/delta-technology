import { FeatureSection } from "@/components/sections/FeatureSection";
import { Button } from "@/components/ui/button";
import { Link } from "@/navigation";

export default function HospitalityPage() {
    return (
        <div className="pt-20">
            {/* Page Header */}
            <section className="bg-slate-900 py-20 text-center text-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Hospitality Solutions</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Elevando la experiencia del huésped con tecnología de clase mundial.
                    </p>
                </div>
            </section>

            <FeatureSection
                id="viggo"
                title="Viggo SmartTV"
                description="Plataforma de TV interactiva en la nube que transforma los televisores de las habitaciones en centros de comunicación y entretenimiento. Personalice la bienvenida, ofrezca check-out express y comuníquese directamente con sus huéspedes."
                features={[
                    "Interfaz totalmente personalizable con branding del hotel.",
                    "Integración certificada con Oracle Opera, Infor y PMS locales.",
                    "ViggoCAST para streaming seguro desde dispositivos móviles.",
                    "Sin necesidad de servidores locales costosos (Solución Cloud)."
                ]}
                image="https://images.unsplash.com/photo-1593696954577-ab3d39317b97?q=80&w=2066&auto=format&fit=crop"
                imageAlt="Viggo Smart TV Interface"
                color="text-blue-600"
            />

            <FeatureSection
                id="zapping"
                reversed
                title="Zapping TV"
                description="La evolución de la televisión por cable para hoteles. Ofrezca grillas de canales HD premium sin complejas instalaciones satelitales, todo a través de IP."
                features={[
                    "Más de 100 canales en vivo en alta definición.",
                    "Replay de 24 horas y VOD incluido.",
                    "Instalación simple vía app en SmartTVs compatibles.",
                    "Modelo flexible de suscripción por habitación."
                ]}
                image="https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=2069&auto=format&fit=crop"
                imageAlt="Zapping TV Experience"
                color="text-red-500"
            />

            <FeatureSection
                id="hotelinking"
                title="Hotelinking"
                description="Automatice la captación de datos y el marketing hotelero a través del WiFi. Fidelice a sus clientes y aumente las reservas directas con el CRM especializado en hospitality."
                features={[
                    "Captación de datos reales (GDPR compliant) vía portal cautivo.",
                    "Automatización de emails pre y post estancia.",
                    "Reputación online: encuestas automáticas integradas con TripAdvisor/Google.",
                    "Match de datos con PMS para perfiles enriquecidos."
                ]}
                image="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
                imageAlt="Hotelinking Dashboard"
                color="text-indigo-600"
            />

            <FeatureSection
                id="nowsignage"
                reversed
                title="Nowsignage"
                description="CMS de cartelería digital multipremiado. Gestione pantallas en el lobby, menús digitales en restaurantes y comunicaciones de staff desde una plataforma nube intuitiva."
                features={[
                    "Gestión centralizada de múltiples pantallas y ubicaciones.",
                    "Integración nativa con PowerBI, Canva, Instagram y más.",
                    "Programación avanzada de contenidos por hora/día.",
                    "Compatible con SoC (System on Chip) de Samsung, LG y Philips."
                ]}
                image="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
                imageAlt="Nowsignage Digital Signage"
                color="text-purple-600"
            />

            {/* CTA Final */}
            <section className="bg-slate-50 dark:bg-slate-800 py-20 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-6">¿Interesado en una demostración?</h2>
                    <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-12 h-14 text-lg">
                        <Link href="/contact">
                            Hablemos con un experto
                        </Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}
