import { AdminEditOfferPage } from "@/admin/pages/offers/AdminEditOfferPage";

export default async function EditarOfertaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AdminEditOfferPage id={id} />;
}
