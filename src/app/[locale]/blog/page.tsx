import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogData } from "@/data/blog";

export default function BlogPage() {
    return (
        <div className="pt-20">
            {/* Header */}
            <section className="bg-slate-900 py-24 text-center text-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Insights & Noticias</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Tendencias en tecnología hotelera, análisis de industria y novedades de Delta Technology.
                    </p>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-20 bg-slate-50 dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogData.map((post, index) => (
                            <Card key={index} className="flex flex-col hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-800">
                                <div className="h-56 bg-slate-200 relative overflow-hidden rounded-t-lg">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform hover:scale-105 duration-700"
                                        style={{ backgroundImage: `url(${post.image})` }}
                                    />
                                    <Badge className="absolute top-4 left-4 bg-emerald-500 hover:bg-emerald-600 text-white border-none">
                                        {post.category}
                                    </Badge>
                                </div>

                                <CardHeader className="pb-2">
                                    <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {post.date}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <User className="w-3 h-3" />
                                            DeltaTech Team
                                        </span>
                                    </div>
                                    <CardTitle className="text-xl leading-tight hover:text-emerald-600 transition-colors cursor-pointer">
                                        {post.title}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent className="flex-grow">
                                    <p className="text-slate-600 dark:text-slate-400 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                </CardContent>

                                <CardFooter className="pt-0">
                                    <Button variant="link" className="px-0 group text-emerald-600">
                                        Leer Artículo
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
