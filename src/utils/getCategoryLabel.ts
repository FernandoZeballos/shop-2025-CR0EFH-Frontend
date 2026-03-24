export const getCategoryLabel = (categoryId: string) => {
  const categories: Record<string, string> = {
    ropa: "Ropa e Indumentaria",
    cosmetica: "Cosmética",
    regalos: "Regalos Personalizados",
    impresiones: "Impresiones y Librería",
  };

  return categories[categoryId] || categoryId;
};
