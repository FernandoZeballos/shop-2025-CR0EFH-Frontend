import { CustomPagination } from "@/components/custom/CustomPagination";
import { ProductsGrid } from "@/shop/components/ProductsGrid";
import { ActiveOffersGrid } from "@/shop/components/ActiveOffersGrid";
import { getProductsAction } from "@/shop/actions/get-products.action";
import { getCategoryLabel } from "@/utils/getCategoryLabel";
import { CategoryHeader } from "../components/CategoryHeader";

interface Props {
  params: Promise<{ categoryId: string }>;
  searchParams?: Promise<{
    query?: string;
    page?: string;
    limit?: string;
    units?: string;
    price?: string;
    sizes?: string;
    gender?: string;
  }>;
}

const getPriceRange = (price: string | undefined) => {
  switch (price) {
    case "0-5000": return { minPrice: 0, maxPrice: 5000 };
    case "5000-15000": return { minPrice: 5000, maxPrice: 15000 };
    case "15000-50000": return { minPrice: 15000, maxPrice: 50000 };
    case "50000+": return { minPrice: 50000, maxPrice: undefined };
    default: return { minPrice: undefined, maxPrice: undefined };
  }
};

export default async function CategoryPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;

  const { categoryId } = params;
  const page = searchParams?.page || "1";
  const limit = 9;
  const offset = (Number(page) - 1) * limit;

  const { minPrice, maxPrice } = getPriceRange(searchParams?.price);

  const data = categoryId !== "ofertas"
    ? await getProductsAction({
        limit,
        offset,
        units: searchParams?.units,
        minPrice,
        maxPrice,
        category: categoryId === "todos" ? undefined : categoryId,
        query: searchParams?.query,
        sizes: searchParams?.sizes,
        gender: searchParams?.gender,
      })
    : null;

  const title = categoryId === "ofertas" 
    ? "Ofertas Especiales" 
    : categoryId === "todos" 
      ? "Catálogo Completo" 
      : getCategoryLabel(categoryId);

  return (
    <main className="pb-20">
      <CategoryHeader title={title} categoryId={categoryId} />

      <section className="container mx-auto px-4 lg:px-8">
        {categoryId === "ofertas" ? (
          <ActiveOffersGrid />
        ) : (
          <>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <ProductsGrid products={data?.products || []} />
            </div>
            <div className="mt-12 flex justify-center">
              <CustomPagination totalPages={data?.pages || 0} />
            </div>
          </>
        )}
      </section>
    </main>
  );
}
