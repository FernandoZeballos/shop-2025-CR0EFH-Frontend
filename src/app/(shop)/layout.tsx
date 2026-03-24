"use client";

import { CustomHeader } from "@/shop/components/CustomHeader";
import { CustomFooter } from "@/shop/components/CustomFooter";
import { FloatingCart } from "@/shop/components/cart/FloatingCart";
import { CartDrawer } from "@/shop/components/cart/CartDrawer";
import { useCartStore } from "@/shop/store/cart/cart.store";
import { useRouter } from "next/navigation";
import { FloatingTicketButton } from "@/shop/components/FloatingTicketButton";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const setCartOpen = useCartStore((state) => state.setCartOpen);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      <CustomHeader />
      {children}
      <CustomFooter />
      <FloatingCart />
      <FloatingTicketButton />
      
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          router.push("/checkout");
        }}
      />
    </div>
  );
}
