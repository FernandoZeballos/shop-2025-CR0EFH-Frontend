"use client";

import Image from "next/image";
import { Upload, X } from "lucide-react";

interface Props {
  dragActive: boolean;
  handleDrag: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  currentImages: string[];
  removeCurrentImage: (image: string) => void;
  newFiles: File[];
  newFilePreviewUrls: string[];
  removeNewFile: (file: File) => void;
}

export const ProductImageZone = ({
  dragActive,
  handleDrag,
  handleDrop,
  handleFileChange,
  currentImages,
  removeCurrentImage,
  newFiles,
  newFilePreviewUrls,
  removeNewFile,
}: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-6">
        Imágenes del producto
      </h2>

      <div
        className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${
          dragActive
            ? "border-blue-400 bg-blue-50"
            : "border-slate-300 hover:border-slate-400"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
        />
        <div className="space-y-4">
          <Upload className="mx-auto h-12 w-12 text-slate-400" />
          <p className="text-lg font-medium text-slate-700">Arrastra las imágenes aquí</p>
          <p className="text-sm text-slate-500">o haz clic para buscar</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <h3 className="text-sm font-medium text-slate-700">Imágenes actuales</h3>
        <div className="grid grid-cols-2 gap-3">
          {currentImages.map((image) => {
            const baseUrl =
              process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
            const imgSrc = image.includes("http")
              ? image
              : `${baseUrl}/api/files/product/${image}`;

            return (
              <div key={image} className="relative group">
                <div className="aspect-square bg-slate-100 rounded-lg border border-slate-200 relative overflow-hidden">
                  <Image
                    src={imgSrc}
                    alt="Product"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeCurrentImage(image)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {newFiles.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-medium text-slate-700">Por cargar</h3>
          <div className="grid grid-cols-2 gap-3">
            {newFiles.map((file, index) => (
              <div key={file.name + index} className="relative group">
                <div className="aspect-square bg-slate-100 rounded-lg border border-slate-200 relative overflow-hidden">
                  <Image
                    src={newFilePreviewUrls[index]}
                    alt="Preview"
                    fill
                    className="object-cover rounded-lg"
                    unoptimized
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeNewFile(file)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
