"use client";

import Image from "next/image";
import Link from "next/link";
import { ImageOff, PackageOpen, PencilIcon } from "lucide-react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { currencyFormatter } from "@/lib/currency-formatter";
import { CATEGORY_LABELS } from "@/interfaces/product.interface";
import type { Category, Product } from "@/interfaces/product.interface";

interface Props {
  products: Product[];
}

const formatAttributeColumn = (product: Product) => {
  if (product.category === "ropa") {
    const sizes = product.sizes || [];
    return sizes.length > 0 ? sizes.join(", ") : "—";
  }
  return product.units.length > 0 ? product.units.join(", ") : "—";
};

export const AdminProductsTable = ({ products }: Props) => {
  const hasProducts = products.length > 0;

  return (
    <Table className="bg-white shadow-sm border border-gray-200 mb-10 rounded-xl overflow-hidden">
      <TableHeader className="bg-slate-50">
        <TableRow>
          <TableHead className="w-24">Imagen</TableHead>
          <TableHead>Nombre</TableHead>
          <TableHead>Precio</TableHead>
          <TableHead>Categoría</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead>Talles / Unidades</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {!hasProducts && (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-20">
              <div className="flex flex-col items-center gap-3 text-slate-400">
                <PackageOpen className="w-12 h-12 stroke-1" />
                <p className="text-lg font-medium">No hay productos registrados</p>
              </div>
            </TableCell>
          </TableRow>
        )}
        {products.map((product) => {
          const baseUrl =
            process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
          const firstImage = product.images[0];
          const imgSrc =
            firstImage && !firstImage.includes("http")
              ? `${baseUrl}/api/files/product/${firstImage}`
              : firstImage;

          return (
            <TableRow
              key={product.id}
              className="hover:bg-slate-50/50 transition-colors"
            >
              <TableCell>
                <div className="relative w-16 h-16 rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
                  {imgSrc ? (
                    <Image
                      src={imgSrc}
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full">
                      <ImageOff className="w-6 h-6 text-slate-300" />
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell className="max-w-xs">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="font-semibold text-slate-900 hover:text-blue-600 transition-colors truncate block"
                  title={product.title}
                >
                  {product.title}
                </Link>
                <span className="text-xs text-slate-500 font-mono">
                  #{product.id.slice(0, 8)}
                </span>
              </TableCell>
              <TableCell className="font-medium text-slate-900">
                {currencyFormatter(product.price)}
              </TableCell>
              <TableCell>
                <span className="px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 rounded-md">
                  {CATEGORY_LABELS[product.category as Category] ||
                    product.category}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      product.stock > 10
                        ? "bg-green-500"
                        : product.stock > 0
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                  />
                  <span className="text-sm font-medium">{product.stock}</span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-slate-500 italic">
                {formatAttributeColumn(product)}
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" asChild>
                  <Link href={`/admin/products/${product.id}`}>
                    <PencilIcon className="w-4 h-4 text-slate-400 hover:text-blue-600 transition-colors" />
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};
