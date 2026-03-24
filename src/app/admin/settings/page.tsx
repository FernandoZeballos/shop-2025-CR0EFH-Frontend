"use client";

import { useState, useEffect } from "react";
import { AdminTitle } from "@/admin/components/AdminTitle";
import { useAuthStore } from "@/auth/store/auth.store";
import { Button } from "@/components/ui/button";
import {
  Store,
  Globe,
  Palette,
  Shield,
  Save,
  Bell,
  CreditCard,
} from "lucide-react";
import { toast } from "sonner";
import { getSettingsAction } from "@/admin/actions/get-settings.action";
import { updateSettingsAction } from "@/admin/actions/update-settings.action";

const SETTINGS_SECTIONS = [
  { id: "general", label: "General", icon: Store },
  { id: "appearance", label: "Apariencia", icon: Palette },
];

export default function AdminSettingsPage() {
  const { user } = useAuthStore();
  const [activeSection, setActiveSection] = useState("general");
  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [storePhone, setStorePhone] = useState("");
  const [storeAddress, setStoreAddress] = useState("");
  const [homeProductsLimit, setHomeProductsLimit] = useState("8");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getSettingsAction().then((data) => {
      if (data) {
        setStoreName(data.storeName || "");
        setStoreDescription(data.storeDescription || "");
        setStorePhone(data.storePhone || "");
        setStoreAddress(data.storeAddress || "");
        setHomeProductsLimit(data.homeProductsLimit || "8");
      }
      setIsLoading(false);
    });
  }, []);

  const handleSave = async () => {
    const loadingToast = toast.loading("Guardando configuración...");
    const success = await updateSettingsAction({
      storeName,
      storeDescription,
      storePhone,
      storeAddress,
      homeProductsLimit,
    });
    toast.dismiss(loadingToast);
    
    if (success) {
      toast.success("Configuración guardada correctamente");
    } else {
      toast.error("Error al guardar la configuración");
    }
  };

  return (
    <>
      <AdminTitle
        title="Configuración"
        subtitle="Personaliza tu tienda y gestiona las preferencias"
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 h-fit">
          <nav className="space-y-1">
            {SETTINGS_SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeSection === section.id
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {activeSection === "general" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Información general de la tienda
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de la tienda
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción
                </label>
                <textarea
                  rows={3}
                  value={storeDescription}
                  onChange={(e) => setStoreDescription(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono de contacto
                  </label>
                  <input
                    type="tel"
                    value={storePhone}
                    onChange={(e) => setStorePhone(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección
                  </label>
                  <input
                    type="text"
                    value={storeAddress}
                    onChange={(e) => setStoreAddress(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-medium text-gray-900 mb-3">
                  Administrador actual
                </h3>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {user?.fullName?.substring(0, 2) || "AD"}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {user?.fullName || "Administrador"}
                    </p>
                    <p className="text-sm text-gray-500">
                      {user?.email || "admin@tienda.com"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Guardar cambios
                </Button>
              </div>
            </div>
          )}

          {activeSection === "appearance" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Configuración de Apariencia
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cantidad de productos en el inicio
                </label>
                <input
                  type="number"
                  min="4"
                  max="40"
                  step="4"
                  value={homeProductsLimit}
                  onChange={(e) => setHomeProductsLimit(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Controla cuántos productos se muestran inicialmente en la pantalla principal de la tienda.
                </p>
              </div>

              <div className="flex justify-end pt-4">
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Guardar cambios
                </Button>
              </div>
            </div>
          )}

          {activeSection !== "general" && activeSection !== "appearance" && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                {(() => {
                  const section = SETTINGS_SECTIONS.find(
                    (s) => s.id === activeSection,
                  );
                  const Icon = section?.icon || Store;
                  return <Icon className="w-8 h-8 text-gray-400" />;
                })()}
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {SETTINGS_SECTIONS.find((s) => s.id === activeSection)?.label}
              </h3>
              <p className="text-gray-500 max-w-md mx-auto">
                Esta sección se habilitará próximamente. Podrás configurar las
                opciones de{" "}
                {SETTINGS_SECTIONS.find(
                  (s) => s.id === activeSection,
                )?.label.toLowerCase()}{" "}
                desde aquí.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
