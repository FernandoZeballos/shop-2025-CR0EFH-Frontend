"use client";

import { useState, useCallback, useEffect } from "react";
import { Loader2, ArrowLeft, UploadCloud, Smartphone, SaveAll, Sparkles, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScannedProduct } from "@/admin/interfaces/scanner.schema";
import { ScannedItemCard } from "./components/ScannedItemCard";
import { DraftProductEditor } from "./components/DraftProductEditor";
import { createUpdateProductAction } from "@/admin/actions/create-update-product.action";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { mirianApi } from "@/api/mirian-api";
import { processClassicOCR } from "@/admin/utils/classic-ocr";
import { CameraModal } from "@/components/custom/CameraModal";

const CATEGORIES = [
  { id: "ropa", label: "👗 Ropa" },
  { id: "cosmetica", label: "💄 Cosmética" },
  { id: "regalos", label: "🎁 Regalos" },
  { id: "impresiones", label: "🖨️ Impresiones" },
];

export const ScannerPage = () => {
  const searchParams = useSearchParams();
  const [isScanning, setIsScanning] = useState(false);
  const [scanMode, setScanMode] = useState<"ai" | "classic">((searchParams.get("mode") as "ai" | "classic") || "ai");
  const [defaultCategory, setDefaultCategory] = useState<string>("regalos");
  const [dragActive, setDragActive] = useState(false);
  const [scannedItems, setScannedItems] = useState<ScannedProduct[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  useEffect(() => {
    const mode = searchParams.get("mode");
    if (mode === "ai" || mode === "classic") {
      setScanMode(mode);
    }
  }, [searchParams]);

  const processFile = useCallback(async (file: File) => {
    if (!file) return;
    setIsScanning(true);
    
    try {
      let items: any[] = [];

      if (scanMode === "ai") {
        const formData = new FormData();
        formData.append("file", file);
        const { data } = await mirianApi.post("/inventory/scan-invoice", formData);
        items = Array.isArray(data) ? data : [];
      } else {
        toast.info("Iniciando escaneo local...");
        items = await processClassicOCR(file);
      }

      if (items.length > 0) {
        const mappedItems = items.map((item: any, idx: number) => ({
          tempId: `temp-${Date.now()}-${idx}`,
          title: item.scannedName || "Producto sin nombre",
          costPrice: item.wholesaleCostUnit || 0,
          retailPrice: item.retailPrice || (item.wholesaleCostUnit ? item.wholesaleCostUnit * 1.4 : 0),
          quantity: item.quantity || 1,
          category: item.category || (scanMode === "classic" ? defaultCategory : "regalos"),
          slug: (item.scannedName || "").toLowerCase().replace(/[^a-z0-9]/g, "-") + `-${Date.now()}`,
          files: [],
          units: ["u"],
          sizes: item.suggestedSizes || [],
          gender: item.suggestedGender || "unisex",
          description: ""
        }));
        setScannedItems(mappedItems);
        if (mappedItems.length > 0) setSelectedIndex(0);
        toast.success(scanMode === "ai" ? "IA clasificó los productos con éxito" : "Escaneo local completado");
      } else {
        toast.error("No se detectaron productos.");
      }
    } catch (e: any) {
      toast.error("Fallo en el servicio. Intenta con otra imagen.");
    } finally {
      setIsScanning(false);
    }
  }, [scanMode, defaultCategory]);

  // ... (handlers handleDrag, handleDrop, handleInputChange, updateProduct)
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const updateProduct = (updated: ScannedProduct) => {
    const newItems = [...scannedItems];
    newItems[selectedIndex!] = updated;
    setScannedItems(newItems);
  };

  const handleSaveIndividual = async (product: ScannedProduct) => {
    setIsSaving(true);
    try {
      await createUpdateProductAction({
        id: "new",
        title: product.title,
        description: product.description || `Ingreso vía Scanner - ${new Date().toLocaleDateString()}`,
        price: product.retailPrice,
        costPrice: product.costPrice,
        stock: product.quantity,
        files: product.files,
        category: product.category,
        units: product.units || ["u"],
        sizes: product.sizes || [],
        gender: product.gender || "unisex",
        slug: product.slug,
      } as any);
      
      const remaining = scannedItems.filter(item => item.tempId !== product.tempId);
      setScannedItems(remaining);
      setSelectedIndex(remaining.length > 0 ? 0 : null);
      toast.success(`"${product.title}" guardado`);
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAll = async () => {
    if (scannedItems.length === 0) return;
    setIsSaving(true);
    const toastId = toast.loading(`Ingresando lote...`);
    
    for (const item of [...scannedItems]) {
      try {
        await createUpdateProductAction({
          id: "new",
          title: item.title,
          description: item.description || "Carga masiva automática",
          price: item.retailPrice,
          costPrice: item.costPrice,
          stock: item.quantity,
          files: item.files,
          category: item.category,
          units: item.units || ["u"],
          sizes: item.sizes || [],
          gender: item.gender || "unisex",
          slug: item.slug,
        } as any);
        setScannedItems(prev => prev.filter(p => p.tempId !== item.tempId));
      } catch (e) {}
    }
    setIsSaving(false);
    setSelectedIndex(null);
    toast.dismiss(toastId);
    toast.success("¡Todo el lote ha sido ingresado!");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col" onDragEnter={handleDrag}>
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div className="flex flex-col">
            <h1 className="text-lg font-black text-slate-900 uppercase tracking-tight">Scanner Pro</h1>
            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Mirian Smart Inventory</span>
          </div>
        </div>
        
        {scannedItems.length === 0 && (
          <div className="flex items-center gap-4">
            {/* Solo mostramos el selector si está en MODO CLÁSICO */}
            {scanMode === "classic" && (
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 animate-in fade-in zoom-in duration-300">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setDefaultCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${defaultCategory === cat.id ? "bg-white text-blue-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
              <button 
                onClick={() => setScanMode("ai")} 
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-black transition-all ${scanMode === "ai" ? "bg-slate-900 text-white shadow-lg shadow-slate-200" : "text-slate-500"}`}
              >
                <Sparkles className="w-3.5 h-3.5" /> MODO IA
              </button>
              <button 
                onClick={() => setScanMode("classic")} 
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-black transition-all ${scanMode === "classic" ? "bg-slate-900 text-white shadow-lg shadow-slate-200" : "text-slate-500"}`}
              >
                <Cpu className="w-3.5 h-3.5" /> MODO CLÁSICO
              </button>
            </div>
          </div>
        )}

        {scannedItems.length > 0 && (
          <div className="flex gap-3 animate-in slide-in-from-right duration-500">
            <Button variant="ghost" onClick={() => setScannedItems([])} className="rounded-xl text-slate-400 font-bold text-xs">DESCARTAR</Button>
            <Button onClick={handleSaveAll} disabled={isSaving} className="rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-black text-xs px-6 shadow-lg transition-all">
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <SaveAll className="w-4 h-4 mr-2" />}
              CONFIRMAR TODO ({scannedItems.length})
            </Button>
          </div>
        )}
      </header>

      <main className="flex-1 flex overflow-hidden">
        {scannedItems.length === 0 ? (
          <div 
            className={`flex-1 flex flex-col items-center justify-center p-8 text-center transition-all duration-300 ${dragActive ? "bg-blue-50 scale-95" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className={`w-40 h-40 bg-white rounded-[2.5rem] flex items-center justify-center shadow-2xl transition-transform duration-500 ${dragActive ? "scale-110 rotate-12" : "ring-8 ring-blue-50"}`}>
              {isScanning ? (
                <div className="relative">
                  <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                  <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-400 animate-pulse" />
                </div>
              ) : (
                scanMode === "ai" ? <Sparkles className="w-16 h-16 text-blue-500" /> : <UploadCloud className="w-16 h-16 text-slate-400" />
              )}
            </div>
            
            <div className="max-w-md mt-10 space-y-4">
              <h2 className="text-4xl font-black text-slate-900 leading-tight">
                {scanMode === "ai" ? "IA Analizando..." : "Escáner Local"}
              </h2>
              <p className="text-slate-500 text-lg">
                {scanMode === "ai" 
                  ? "Sube la boleta y deja que Gemini clasifique todo automáticamente." 
                  : `Cargando en: ${CATEGORIES.find(c => c.id === defaultCategory)?.label}`}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center">
                <div className="relative group">
                   <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={handleInputChange} disabled={isScanning} />
                   <Button disabled={isScanning} className="rounded-2xl h-14 px-8 shadow-xl shadow-blue-500/30 font-black text-lg bg-blue-600 hover:bg-blue-700 transition-all">
                     Seleccionar Archivo
                   </Button>
                </div>
                <Button onClick={() => setIsCameraOpen(true)} disabled={isScanning} variant="outline" className="rounded-2xl h-14 px-8 border-2 border-slate-200 font-bold text-lg bg-white hover:bg-slate-50">
                  <Smartphone className="mr-2 w-5 h-5 text-blue-600" />
                  Abrir Cámara
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-12 h-full animate-in fade-in duration-700">
            <div className="col-span-12 lg:col-span-4 border-r border-slate-200 bg-white overflow-y-auto p-6 space-y-4 custom-scrollbar">
              <div className="flex items-center justify-between mb-6 sticky top-0 bg-white py-2 z-10">
                <h2 className="font-black text-slate-400 uppercase text-[10px] tracking-[0.2em]">Productos Detectados ({scannedItems.length})</h2>
              </div>
              {scannedItems.map((item, idx) => (
                <ScannedItemCard key={item.tempId} product={item} isSelected={selectedIndex === idx} onSelect={() => setSelectedIndex(idx)} isValid={item.title.length > 0 && item.price > 0} />
              ))}
            </div>

            <div className="col-span-12 lg:col-span-8 bg-slate-50/50 p-6 md:p-10 relative overflow-y-auto custom-scrollbar">
              {selectedIndex !== null ? (
                <div className="max-w-2xl mx-auto">
                  <DraftProductEditor product={scannedItems[selectedIndex]} onUpdate={updateProduct} onSaveIndividual={handleSaveIndividual} isSaving={isSaving} />
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 italic">Selecciona un producto para verificar los datos</div>
              )}
            </div>
          </div>
        )}
      </main>

      {dragActive && (
        <div className="fixed inset-0 bg-blue-600/20 backdrop-blur-sm z-50 flex items-center justify-center pointer-events-none">
          <div className="bg-white p-10 rounded-full shadow-2xl animate-bounce border-4 border-blue-500">
            <UploadCloud className="w-20 h-20 text-blue-600" />
          </div>
        </div>
      )}

      <CameraModal isOpen={isCameraOpen} onClose={() => setIsCameraOpen(false)} onCapture={processFile} />
    </div>
  );
};
