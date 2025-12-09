"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"; // Need to create this
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"; // Need to create this (shadcn pattern)
import { useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";

// Simplified Form UI components directly here if shadcn installation is complex without npm
// But I will try to use standard HTML + Tailwind for inputs if Shadcn components are missing.
// Actually, I'll create `src/components/ui/input.tsx`, `textarea.tsx`, `label.tsx`.

// Schema
const formSchema = z.object({
    name: z.string().min(2, { message: "El nombre es requerido." }),
    email: z.string().email({ message: "Email inválido." }),
    company: z.string().optional(),
    phone: z.string().optional(),
    interest: z.string().min(1, { message: "Seleccione un interés." }),
    message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres." }),
});

export const ContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            phone: "",
            interest: "Hospitality Solutions",
            message: "",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log(values);
        setIsSubmitting(false);
        setIsSuccess(true);
    }

    if (isSuccess) {
        return (
            <div className="flex flex-col items-center justify-center p-8 bg-green-50 rounded-xl text-center">
                <CheckCircle size={48} className="text-green-500 mb-4" />
                <h3 className="text-2xl font-bold text-green-700 mb-2">¡Mensaje Enviado!</h3>
                <p className="text-green-600">Gracias por contactarnos. Un experto se pondrá en contacto contigo pronto.</p>
                <Button variant="outline" className="mt-6" onClick={() => setIsSuccess(false)}>
                    Enviar otro mensaje
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Nombre Completo</label>
                    <input
                        {...form.register("name")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Juan Pérez"
                    />
                    {form.formState.errors.name && <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Empresa</label>
                    <input
                        {...form.register("company")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Hotel XYZ"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Email Corporativo</label>
                    <input
                        {...form.register("email")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="juan@empresa.com"
                    />
                    {form.formState.errors.email && <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>}
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Teléfono</label>
                    <input
                        {...form.register("phone")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="+56 9 ..."
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Estoy interesado en</label>
                <select
                    {...form.register("interest")}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <option value="Hospitality Solutions">Soluciones Hospitality (Viggo, PMS)</option>
                    <option value="Services">Servicios TI / Redes</option>
                    <option value="TV">TV Interactiva / IPTV</option>
                    <option value="WiFi">WiFi Hotelero</option>
                    <option value="Other">Otro</option>
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Mensaje</label>
                <textarea
                    {...form.register("message")}
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Cuéntanos sobre tu proyecto..."
                />
                {form.formState.errors.message && <p className="text-xs text-red-500">{form.formState.errors.message.message}</p>}
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-lg h-12" disabled={isSubmitting}>
                {isSubmitting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Enviando...
                    </>
                ) : (
                    "Solicitar Cotización"
                )}
            </Button>
        </form>
    );
};
