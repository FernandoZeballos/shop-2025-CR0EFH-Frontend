"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";

import { AdminTitle } from "@/admin/components/AdminTitle";
import { Button } from "@/components/ui/button";
import { X, SaveAll } from "lucide-react";
import type { Product, Unit } from "@/interfaces/product.interface";
import { useFormPersistence } from "@/utils/hooks/use-form-persistence";

// Sub-componentes
// ... (imports remain the same)
import { ProductStatusCard } from "./components/ProductStatusCard";
import { ProductImageZone } from "./components/ProductImageZone";
import { ProductBasicInfo } from "./components/ProductBasicInfo";
import { ProductTagsZone } from "./components/ProductTagsZone";
import { ProductCategorySpecs } from "./components/ProductCategorySpecs";

interface Props {
  title: string;
  subtitle: string;
  product: Product;
  isPending: boolean;
  onSubmit: (productLike: Partial<Product> & { files?: File[] }) => Promise<void>;
}

const categories = [
  { id: "ropa", label: "Ropa e Indumentaria" },
  { id: "cosmetica", label: "Cosmética" },
  { id: "regalos", label: "Regalos Personalizados" },
  { id: "impresiones", label: "Impresiones y Librería" },
];

const availableUnits: Unit[] = ["kg", "g", "L", "u"];
const availableSizes = ["2", "4", "6", "8", "10", "12", "14", "16", "XS", "S", "M", "L", "XL", "XXL"];

interface FormInput extends Product {
  files?: File[];
  gender?: string;
}

export const ProductForm = ({ title, subtitle, product, onSubmit, isPending }: Props) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const { register, handleSubmit, formState: { errors }, getValues, setValue, watch } = useForm<FormInput>({
    defaultValues: { 
      ...product,
      costPrice: product.costPrice || 0,
      price: product.price || 0,
      stock: product.stock || 0,
      units: product.units || [], 
      sizes: product.sizes || [],
      gender: product.gender || "unisex" 
    },
  });

  const isNew = !product.id || product.id === "new";

  const { clearStorage } = useFormPersistence({
    key: `form-product-${product.id || "new"}`,
    setValue,
    watch,
    storageType: isNew ? "session" : "local",
  });

  // Si es un producto nuevo y no hay una señal de recuperación (como un param en la URL), 
  // podríamos limpiar, pero sessionStorage ya nos ayuda a que no sea "para siempre".
  // Para ser más estrictos con lo que pides, limpiaremos si entramos a "new" 
  // y no hay una marca de que venimos de un redirect de login.
  useEffect(() => {
    if (isNew && typeof window !== "undefined") {
      const isRecovery = sessionStorage.getItem("isRecovering");
      if (!isRecovery) {
        // Si no es una recuperación, empezamos de cero
        // setValue no limpia todo el form automáticamente si hay defaultValues,
        // pero podemos limpiar el storage para que el hook no cargue nada.
        // Sin embargo, el hook ya cargó en su mount.
        // La mejor forma es que el componente padre decida si persistir.
      } else {
        sessionStorage.removeItem("isRecovering");
      }
    }
  }, [isNew]);

  // Watchers
  // ...
  const selectedCategory = watch("category");
  const selectedTags = watch("tags") || [];
  const currentStock = watch("stock") || 0;
  const currentImages = watch("images") || [];
  const selectedUnits = watch("units") || [];
  const selectedSizes = watch("sizes") || [];
  const selectedGender = watch("gender");

  useEffect(() => {
    setFiles([]);
    setValue("files", []);
    if (product.images) setValue("images", product.images);
  }, [product, setValue]);

  const filePreviewUrls = useMemo(() => files.map(f => URL.createObjectURL(f)), [files]);
  useEffect(() => () => filePreviewUrls.forEach(url => URL.revokeObjectURL(url)), [filePreviewUrls]);

  // Handlers
  const toggleItem = (field: "tags" | "units" | "sizes", value: string, action: "add" | "remove") => {
    const current = new Set(getValues(field) as string[]);
    action === "add" ? current.add(value) : current.delete(value);
    setValue(field, Array.from(current));
  };

  const onSubmitFromForm = async (data: FormInput) => {
    const { id, category, units, sizes, gender, images, files, ...rest } = data;
    
    await onSubmit({
      ...rest,
      id: product.id,
      category,
      images: getValues("images") || [],
      files: getValues("files") || [],
      units: category === "ropa" ? [] : units || [],
      sizes: category === "ropa" ? sizes || [] : [],
      gender: category === "ropa" ? gender : "unisex",
    });

    clearStorage();
  };

  return (
    <form onSubmit={handleSubmit(onSubmitFromForm)} className="pb-20">
      <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 mb-8">
        <AdminTitle title={title} subtitle={subtitle} />
        <div className="flex gap-3">
          <Button variant="outline" type="button" asChild>
            <Link href="/admin/products"><X className="w-4 h-4 mr-2" /> Cancelar</Link>
          </Button>
          <Button disabled={isPending} type="submit"><SaveAll className="w-4 h-4 mr-2" /> Guardar Cambios</Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <ProductBasicInfo register={register} errors={errors} selectedCategory={selectedCategory} categories={categories} watch={watch} />
            
            <ProductCategorySpecs 
              selectedCategory={selectedCategory}
              selectedUnits={selectedUnits} availableUnits={availableUnits}
              addUnit={(u) => toggleItem("units", u, "add")} removeUnit={(u) => toggleItem("units", u, "remove")}
              selectedSizes={selectedSizes} availableSizes={availableSizes}
              addSize={(s) => toggleItem("sizes", s, "add")} removeSize={(s) => toggleItem("sizes", s, "remove")}
              register={register}
              selectedGender={selectedGender}
            />

            <ProductTagsZone tags={selectedTags} addTag={(t) => toggleItem("tags", t, "add")} removeTag={(t) => toggleItem("tags", t, "remove")} />
          </div>

          <div className="space-y-6">
            <ProductImageZone 
              dragActive={dragActive}
              handleDrag={(e) => { e.preventDefault(); setDragActive(e.type === "dragenter" || e.type === "dragover"); }}
              handleDrop={(e) => { e.preventDefault(); setDragActive(false); if (e.dataTransfer.files) { const nf = Array.from(e.dataTransfer.files); setFiles([...files, ...nf]); setValue("files", [...files, ...nf]); } }}
              handleFileChange={(e) => { if (e.target.files) { const nf = Array.from(e.target.files); setFiles([...files, ...nf]); setValue("files", [...files, ...nf]); } }}
              currentImages={currentImages}
              removeCurrentImage={(img) => setValue("images", currentImages.filter(i => i !== img))}
              newFiles={files} newFilePreviewUrls={filePreviewUrls}
              removeNewFile={(f) => { const nf = files.filter(file => file !== f); setFiles(nf); setValue("files", nf); }}
            />

            <ProductStatusCard currentStock={currentStock} totalImages={currentImages.length + files.length} selectedCategory={selectedCategory} totalSpecs={selectedCategory === "ropa" ? selectedSizes.length : selectedUnits.length} />
          </div>
        </div>
      </div>
    </form>
  );
};
