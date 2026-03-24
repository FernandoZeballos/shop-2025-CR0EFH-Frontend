import { CustomPagination } from "@/components/custom/CustomPagination";
import { CustomJumbotron } from "@/shop/components/CustomJumbotron";
import { ProductsGrid } from "@/shop/components/ProductsGrid";
import { useProducts } from "@/shop/hooks/useProducts";
import { useParams } from "react-router";

export const CategoryPage = () => {
  const { categoryId } = useParams();
  const { data } = useProducts();

  const getCategoryLabel = (cat: string | undefined) => {
    switch (cat) {
      case "ropa":
        return "Ropa";
      case "carniceria":
        return "Carnicería";
      case "verduleria":
        return "Verdulería";
      case "fiambreria":
        return "Fiambrería";
      case "bebidas":
        return "Bebidas";
      case "almacen":
        return "Almacén";
      case "limpieza":
        return "Limpieza";
      default:
        return "Productos";
    }
  };

  return (
    <>
      <CustomJumbotron title={`Categoría: ${getCategoryLabel(categoryId)}`} />

      <ProductsGrid products={data?.products || []} />

      <CustomPagination totalPages={data?.pages || 1} />
    </>
  );
};
