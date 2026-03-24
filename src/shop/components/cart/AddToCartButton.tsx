import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCartStore } from "@/shop/store/cart/cart.store";
import type { Product, Unit } from "@/interfaces/product.interface";

interface Props {
  product: Product;
  iconOnly?: boolean;
}

export const AddToCartButton = ({ product, iconOnly = false }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<Unit>(product.units[0]);
  const [quantity, setQuantity] = useState<string>("1");
  const addProduct = useCartStore((state) => state.addProductToCart);

  const isDecimal = ["kg", "L"].includes(selectedUnit);

  const handleAddToCart = () => {
    let finalQty = parseFloat(quantity);
    if (isNaN(finalQty) || finalQty <= 0) return;

    if (!isDecimal) {
      finalQty = Math.floor(finalQty); // For unit, grams, or sizes it's whole numbers
    }

    addProduct({
      ...product,
      selectedUnit,
      quantity: finalQty,
    });
    setIsOpen(false);
    setQuantity(isDecimal ? "0.5" : "1");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {iconOnly ? (
          <Button
            size="icon"
            className="bg-white text-slate-900 rounded-full shadow-lg hover:bg-slate-100 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 w-10 h-10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-shopping-cart w-5 h-5"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-blue-600 hover:text-white border-blue-600 text-blue-600 text-xs px-4 py-2 h-8"
          >
            Agregar
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center font-semibold text-xl">
            Agregar al Carrito
          </DialogTitle>
          <DialogDescription className="text-center text-slate-500">
            {product.title} - ${product.price}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {product.units.map((unit) => (
              <Button
                key={unit}
                variant={selectedUnit === unit ? "default" : "outline"}
                onClick={() => setSelectedUnit(unit)}
                size="sm"
                className="flex-1 min-w-12"
              >
                {unit}
              </Button>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 bg-slate-50 p-4 rounded-lg">
            <label className="text-sm font-medium text-slate-600">
              Cantidad:
            </label>
            <Input
              type="number"
              step={isDecimal ? "0.1" : "1"}
              min={isDecimal ? "0.1" : "1"}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-24 text-center text-lg font-semibold h-10"
            />
            <span className="text-slate-500 font-medium w-8 text-left">
              {selectedUnit}
            </span>
          </div>
        </div>

        <DialogFooter className="sm:justify-between flex-row gap-2 mt-4">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setIsOpen(false)}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleAddToCart}
            className="flex-1 bg-primary text-white hover:bg-primary/90"
          >
            Confirmar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
