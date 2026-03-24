import { AdminProductPage } from "@/admin/pages/product/AdminProductPage";

export default async function AdminProductRoute(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;

  return <AdminProductPage id={params.id} />;
}
