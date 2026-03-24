"use client";

interface Props {
  currentStock: number;
  totalImages: number;
  selectedCategory: string;
  totalSpecs: number; // talles o unidades
}

export const ProductStatusCard = ({
  currentStock,
  totalImages,
  selectedCategory,
  totalSpecs,
}: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-6">
        Estado del producto
      </h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
          <span className="text-sm font-medium text-slate-700">Estado</span>
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
            Activo
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
          <span className="text-sm font-medium text-slate-700">Inventario</span>
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full ${
              currentStock > 5
                ? "bg-green-100 text-green-800"
                : currentStock > 0
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
            }`}
          >
            {currentStock > 5
              ? "En stock"
              : currentStock > 0
                ? "Bajo stock"
                : "Sin stock"}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
          <span className="text-sm font-medium text-slate-700">Imágenes</span>
          <span className="text-sm text-slate-600">
            {totalImages} imágenes
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
          <span className="text-sm font-medium text-slate-700">
            {selectedCategory === "ropa" ? "Talles" : "Unidades"}
          </span>
          <span className="text-sm text-slate-600">
            {selectedCategory === "ropa"
              ? `${totalSpecs} talles`
              : `${totalSpecs} unidades`}
          </span>
        </div>
      </div>
    </div>
  );
};
