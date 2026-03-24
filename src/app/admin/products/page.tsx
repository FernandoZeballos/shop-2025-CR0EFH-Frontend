import { AdminTitle } from "@/admin/components/AdminTitle";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { currencyFormatter } from "@/lib/currency-formatter";
import { getProductsAction } from "@/shop/actions/get-products.action";
import { ImageOff, PlusIcon } from "lucide-react";
import Link from "next/link";
import { ProductQuickActions } from "./components/ProductQuickActions";

const CATEGORY_LABELS: Record<string, string> = {
  ropa: "Ropa e Indumentaria",
  cosmetica: "Cosmética",
  regalos: "Regalos Custom",
  impresiones: "Impresiones y Librería",
};

export default async function AdminProductsRoute(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
    limit?: string;
    category?: string;
    stockFilter?: string;
  }>;
}) {
  const searchParams = await props.searchParams;

  const query = searchParams?.query || "";
  const limit = searchParams?.limit || "9";
  const page = searchParams?.page || "1";
  const category = searchParams?.category || undefined;
  const stockFilter = searchParams?.stockFilter || undefined;

  const offset = (Number(page) - 1) * Number(limit);

  const data = await getProductsAction({
    limit: isNaN(+limit) ? 9 : +limit,
    offset: isNaN(+offset) ? 0 : offset,
    query,
    category,
    stockFilter,
  });

  // UX Fix: Si la página actual está vacía pero hay productos en total, 
  // redirigir a la última página válida.
  if (data && data.products.length === 0 && data.count > 0 && Number(page) > 1) {
    const lastPage = Math.ceil(data.count / Number(limit));
    const params = new URLSearchParams({ 
      ...(query ? { query } : {}),
      ...(category ? { category } : {}),
      ...(stockFilter ? { stockFilter } : {}),
      page: lastPage.toString(),
      limit
    });
    
    // En un Server Component de Next.js 15, usamos redirect
    const { redirect } = await import('next/navigation');
    redirect(`/admin/products?${params.toString()}`);
  }

  const pageTitle = category
    ? `Productos - ${CATEGORY_LABELS[category] || category}`
    : "Productos";

  const pageSubtitle = category
    ? `Gestión de productos de ${CATEGORY_LABELS[category] || category}`
    : "Gestión de todos los productos";

  return (
    <>
      <div className="flex justify-between items-center">
        <AdminTitle title={pageTitle} subtitle={pageSubtitle} />

        <div className="flex justify-end mb-10 gap-4">
          <Link href="/admin/products/new">
            <Button>
              <PlusIcon className="mr-2 w-4 h-4" />
              Nuevo producto
            </Button>
          </Link>
        </div>
      </div>

      {/* Category Chips (filtro rápido) */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link href="/admin/products">
          <Button
            variant={!category ? "default" : "outline"}
            size="sm"
            className="rounded-full"
          >
            Todos
          </Button>
        </Link>
        {Object.entries(CATEGORY_LABELS).map(([id, label]) => {
          const params = new URLSearchParams();
          params.set("category", id);
          if (stockFilter) params.set("stockFilter", stockFilter);
          if (query) params.set("query", query);
          
          return (
            <Link key={id} href={`/admin/products?${params.toString()}`}>
              <Button
                variant={category === id ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {label}
              </Button>
            </Link>
          );
        })}
      </div>

      {/* Stock Filter Chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link href={`/admin/products?${category ? `category=${category}` : ""}`}>
          <Button
            variant={!stockFilter ? "default" : "outline"}
            size="sm"
            className="rounded-full"
          >
            Cualquier Stock
          </Button>
        </Link>
        {["inStock", "lowStock", "outOfStock"].map((filter) => {
          const params = new URLSearchParams();
          params.set("stockFilter", filter);
          if (category) params.set("category", category);
          if (query) params.set("query", query);

          const labels: Record<string, string> = {
            inStock: "Stock Bueno (+5)",
            lowStock: "Poco Stock (1-5)",
            outOfStock: "Agotados (0)"
          };

          const variants: Record<string, string> = {
            inStock: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100",
            lowStock: "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100",
            outOfStock: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
          };

          return (
            <Link key={filter} href={`/admin/products?${params.toString()}`}>
              <Button
                variant={stockFilter === filter ? "default" : "outline"}
                size="sm"
                className={`rounded-full ${stockFilter === filter ? "" : variants[filter]}`}
              >
                {labels[filter]}
              </Button>
            </Link>
          );
        })}
      </div>

      {data?.products.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <ImageOff className="mx-auto h-12 w-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            No hay productos
          </h3>
          <p className="text-gray-500 mb-4">
            {category
              ? `No se encontraron productos en la categoría "${CATEGORY_LABELS[category] || category}".`
              : "No se encontraron productos."}
          </p>
          <Link href="/admin/products/new">
            <Button>
              <PlusIcon className="mr-2 w-4 h-4" />
              Crear primer producto
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Imagen</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Unidades / Talles</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.products.map((product) => (
                  <TableRow key={product.id} className="hover:bg-gray-50">
                    <TableCell>
                      {product.images[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                          <ImageOff className="w-6 h-6 text-gray-300" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
                      >
                        {product.title}
                      </Link>
                    </TableCell>
                    <TableCell className="font-medium">
                      {currencyFormatter(product.price)}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {CATEGORY_LABELS[product.category] || product.category}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          product.stock > 5
                            ? "bg-green-100 text-green-800"
                            : product.stock > 0
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {product.stock} unid.
                      </span>
                    </TableCell>
                    <TableCell>
                      {product.category === "ropa"
                        ? product.sizes?.join(", ") || "—"
                        : product.units?.join(", ") || "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <ProductQuickActions productId={product.id} currentStock={product.stock} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <CustomPagination totalPages={data?.pages || 0} />
        </>
      )}
    </>
  );
}
