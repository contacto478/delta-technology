import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { casesData } from "@/data/cases";

export default function CasesPage() {
    return (
        <div className="pt-20">
            {/* Header */}
            <section className="bg-slate-900 py-20 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=3774&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <Badge variant="secondary" className="mb-4 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                        Resultados Comprobados
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Casos de Éxito</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Historias reales de transformación digital en la industria hotelera y corporativa.
                    </p>
                </div>
            </section>

            {/* Cases Grid */}
            <section className="py-20 bg-slate-50 dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {casesData.map((project, index) => (
                            <Card key={index} className="flex flex-col overflow-hidden border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow duration-300">
                                {/* Image Cover */}
                                <div className="h-48 bg-slate-200 relative">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform hover:scale-105 duration-700"
                                        style={{ backgroundImage: `url(${project.image})` }}
                                    />
                                    <Badge className="absolute top-4 right-4 bg-white/90 text-slate-900 backdrop-blur-sm">
                                        {project.category}
                                    </Badge>
                                </div>

                                <CardHeader>
                                    <div className="text-sm font-semibold text-emerald-600 mb-2">{project.client}</div>
                                    <CardTitle className="text-2xl leading-tight mb-2">{project.title}</CardTitle>
                                </CardHeader>

                                <CardContent className="flex-grow space-y-6">
                                    <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 border-b pb-4">
                                        <div>
                                            <span className="font-bold text-slate-900 dark:text-slate-100 block mb-1">El Desafío:</span>
                                            {project.context}
                                        </div>
                                        <div>
                                            <span className="font-bold text-slate-900 dark:text-slate-100 block mb-1">La Solución:</span>
                                            {project.solution}
                                        </div>
                                    </div>

                                    {/* Metrics */}
                                    <div className="space-y-2">
                                        {project.metrics.map((metric, i) => (
                                            <div key={i} className="flex items-center text-sm font-medium text-slate-800 dark:text-slate-200">
                                                <TrendingUp className="w-4 h-4 mr-2 text-emerald-500" />
                                                {metric}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Testimonial */}
                                    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg italic text-sm text-slate-600 border-l-4 border-emerald-500">
                                        "{project.testimonial.text}"
                                        <div className="mt-2 font-semibold text-slate-900 not-italic text-xs">
                                            — {project.testimonial.author}
                                        </div>
                                    </div>
                                </CardContent>

                                <CardFooter className="pt-4 border-t bg-slate-50/50 dark:bg-slate-900/50">
                                    <Button variant="ghost" className="w-full justify-between group text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950">
                                        Ver Caso Completo
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
