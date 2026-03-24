"use client";

import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Save, Store, Phone, MapPin, Hash } from "lucide-react";
import { AdminTitle } from "@/admin/components/AdminTitle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { getSettingsAction } from "@/admin/actions/get-settings.action";
import { mirianApi } from "@/api/mirian-api";
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading";

interface SettingsForm {
  storeName: string;
  storeDescription: string;
  storePhone: string;
  storeAddress: string;
  homeProductsLimit: string;
}

export const SettingsPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<SettingsForm>();

  useEffect(() => {
    getSettingsAction().then(data => {
      if (data) {
        reset({
          storeName: data.storeName || "",
          storeDescription: data.storeDescription || "",
          storePhone: data.storePhone || "",
          storeAddress: data.storeAddress || "",
          homeProductsLimit: data.homeProductsLimit || "8"
        });
      }
      setIsLoading(false);
    });
  }, [reset]);

  const onSubmit = async (data: SettingsForm) => {
    try {
      // Usar petición desde el cliente para poder enviar el token desde localStorage
      const { data: updatedData } = await mirianApi.patch("/settings", data);
      
      if (updatedData) {
        toast.success("Configuración actualizada correctamente");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar los ajustes");
    }
  };

  if (isLoading) return <CustomFullScreenLoading />;

  return (
    <div className="space-y-8 max-w-4xl animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <AdminTitle title="Configuración" subtitle="Personaliza la identidad y el funcionamiento de tu tienda" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Identidad de la Tienda */}
        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-black uppercase tracking-tight">Identidad del Negocio</CardTitle>
                <CardDescription>Estos datos se verán en la página principal y el pie de página.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="storeName" className="font-bold text-slate-700">Nombre de la Tienda</Label>
              <Input 
                id="storeName" 
                {...register("storeName")} 
                placeholder="Ej: Mirian Modas" 
                className="rounded-xl h-12 focus-visible:ring-blue-500 border-slate-200"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="storeDescription" className="font-bold text-slate-700">Descripción / Eslogan</Label>
              <Textarea 
                id="storeDescription" 
                {...register("storeDescription")} 
                placeholder="Breve descripción de lo que vendes..." 
                className="rounded-xl min-h-[100px] focus-visible:ring-blue-500 border-slate-200"
              />
            </div>
          </CardContent>
        </Card>

        {/* Contacto y Ubicación */}
        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 text-green-600 rounded-xl">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-black uppercase tracking-tight">Contacto y Ubicación</CardTitle>
                <CardDescription>¿Cómo pueden encontrarte tus clientes?</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 grid md:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label htmlFor="storePhone" className="font-bold text-slate-700 flex items-center gap-2">
                WhatsApp / Teléfono
              </Label>
              <Input 
                id="storePhone" 
                {...register("storePhone")} 
                placeholder="+54 11 ..." 
                className="rounded-xl h-12 border-slate-200"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="storeAddress" className="font-bold text-slate-700 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Dirección Física
              </Label>
              <Input 
                id="storeAddress" 
                {...register("storeAddress")} 
                placeholder="Ej: Av. Principal 123" 
                className="rounded-xl h-12 border-slate-200"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preferencias de la Tienda */}
        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
                <Hash className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-black uppercase tracking-tight">Preferencias del Catálogo</CardTitle>
                <CardDescription>Ajustes de visualización para el cliente final.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <Label htmlFor="homeProductsLimit" className="font-bold text-slate-700">Límite de productos en Inicio</Label>
                <p className="text-sm text-slate-500">Cantidad de productos que se muestran en la portada antes de paginar.</p>
              </div>
              <Input 
                id="homeProductsLimit" 
                type="number"
                {...register("homeProductsLimit")} 
                className="rounded-xl h-12 w-24 text-center font-bold border-slate-200"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end pt-4">
          <Button 
            disabled={isSubmitting} 
            className="rounded-2xl h-14 px-10 shadow-xl shadow-blue-500/30 font-black text-lg gap-2 bg-blue-600 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
          >
            {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <Save className="w-5 h-5" />}
            GUARDAR CAMBIOS
          </Button>
        </div>
      </form>
    </div>
  );
};

const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>
);
