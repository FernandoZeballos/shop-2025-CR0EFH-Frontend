import { useEffect } from "react";
import { UseFormReturn, Path, PathValue } from "react-hook-form";

interface UseFormPersistenceOptions<T extends Record<string, any>> {
  key: string;
  setValue: UseFormReturn<T>["setValue"];
  watch: UseFormReturn<T>["watch"];
  enabled?: boolean;
  storageType?: "local" | "session";
  onLoad?: (data: Partial<T>) => void;
}

export const useFormPersistence = <T extends Record<string, any>>({
  key,
  setValue,
  watch,
  enabled = true,
  storageType = "local",
  onLoad,
}: UseFormPersistenceOptions<T>) => {
  const storage = typeof window !== "undefined" 
    ? (storageType === "local" ? localStorage : sessionStorage) 
    : null;

  // Cargar datos al montar el componente
  useEffect(() => {
    if (!enabled || !storage) return;

    const savedData = storage.getItem(key);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData) as Partial<T>;
        
        // Iterar sobre las llaves y setear los valores
        Object.keys(parsedData).forEach((field) => {
          const value = parsedData[field];
          setValue(field as Path<T>, value as PathValue<T, Path<T>>, {
            shouldValidate: true,
            shouldDirty: true,
          });
        });

        if (onLoad) onLoad(parsedData);
      } catch (error) {
        console.error("Error parsing saved form data:", error);
      }
    }
  }, [key, setValue, enabled, storage, onLoad]);

  // Guardar datos cuando cambien
  useEffect(() => {
    if (!enabled || !storage) return;

    const subscription = watch((value) => {
      const dataToSave = { ...value };
      if (dataToSave.files) delete dataToSave.files;
      if (dataToSave.imageFiles) delete dataToSave.imageFiles;
      
      storage.setItem(key, JSON.stringify(dataToSave));
    });

    return () => subscription.unsubscribe();
  }, [watch, key, enabled, storage]);

  const clearStorage = () => {
    if (storage) {
      storage.removeItem(key);
    }
  };

  return { clearStorage };
};
