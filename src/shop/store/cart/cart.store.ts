"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, Unit } from "@/interfaces/product.interface";
import type { Offer } from "@/shop/interfaces/offer.schema";

export interface CartProduct extends Product {
  quantity: number;
  selectedUnit: Unit;
  offerId?: string; // Nuevo campo para vincular productos a una oferta específica
}

interface DiscountResult {
  price: number;
  discount: number;
}

export const getDiscountedPrice = (
  item: CartProduct,
  cart: CartProduct[],
  offers: Offer[],
): DiscountResult => {
  let applicableDiscount = 0;

  // 1. Basic product discount
  if (item.isOnOffer && item.discountPercentage) {
    applicableDiscount = item.discountPercentage;
  }

  // 2. Dynamic Volume & Bundle evaluation
  offers.forEach((offer) => {
    const isActive = offer.active || offer.isActive;
    if (!isActive) return;

    if (offer.offerType === "volume") {
      const isItemInVolume = offer.products.some((p) => p.id === item.id);
      const { buyQuantity = 1, payQuantity = 1 } = offer;

      if (isItemInVolume && item.quantity >= buyQuantity) {
        const sets = Math.floor(item.quantity / buyQuantity);
        const remainder = item.quantity % buyQuantity;
        const paidItems = sets * payQuantity + remainder;
        const effectivePrice = (paidItems * item.price) / item.quantity;
        const volumeDiscountPercentage = (1 - effectivePrice / item.price) * 100;

        applicableDiscount = Math.max(applicableDiscount, volumeDiscountPercentage);
      }
    }

    if (offer.offerType === "bundle") {
      // Si el item viene marcado específicamente por esta oferta, usamos el descuento de la oferta
      const isExplicitlyInThisBundle = item.offerId === offer.id;
      
      const allTriggersPresent = offer.products.every((p) =>
        cart.some((cartItem) => cartItem.id === p.id),
      );
      const isItemInBundle =
        offer.products.some((p) => p.id === item.id) ||
        offer.exclusiveProduct?.id === item.id;

      if (isExplicitlyInThisBundle || (allTriggersPresent && isItemInBundle)) {
        applicableDiscount = Math.max(applicableDiscount, offer.discountPercentage || 0);
      }
    }
  });

  return {
    price: item.price * (1 - applicableDiscount / 100),
    discount: applicableDiscount,
  };
};

interface State {
  cart: CartProduct[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  addProductToCart: (product: CartProduct) => void;
  addOfferToCart: (offer: Offer) => void;
  updateProductQuantity: (product: CartProduct, quantity: number) => void;
  removeProduct: (product: CartProduct) => void;
  clearCart: () => void;
}

export const useCartStore = create<State>()(
  persist(
    (set, get) => ({
      cart: [],
      isCartOpen: false,

      setCartOpen: (open: boolean) => set({ isCartOpen: open }),

      getTotalItems: () => {
        const { cart } = get();
        return cart.length;
      },

      getTotalPrice: () => {
        const { cart } = get();
        let offers: Offer[] = [];
        try {
          // Dynamic import to avoid circular dependencies if any
          const { useOffersStore } = require("../offers/offers.store");
          offers = useOffersStore.getState().offers;
        } catch (e) {
          // ignore SSR issues
        }

        return cart.reduce((total, item) => {
          const { price: finalPrice } = getDiscountedPrice(item, cart, offers);
          return total + item.quantity * finalPrice;
        }, 0);
      },

      addProductToCart: (product: CartProduct) => {
        const { cart } = get();
        const existingIndex = cart.findIndex(
          (item) => item.id === product.id && 
                   item.selectedUnit === product.selectedUnit &&
                   item.offerId === product.offerId,
        );

        if (existingIndex === -1) {
          set({ cart: [...cart, product], isCartOpen: true }); // Open cart on add
          return;
        }

        const updatedCart = [...cart];
        updatedCart[existingIndex].quantity += product.quantity;
        set({ cart: updatedCart, isCartOpen: true }); // Open cart on add
      },

      addOfferToCart: (offer: Offer) => {
        const { cart } = get();
        const updatedCart = [...cart];

        // Combinar productos base y producto exclusivo si existe
        const allOfferProducts = [...offer.products];
        if (offer.exclusiveProduct) {
          allOfferProducts.push(offer.exclusiveProduct);
        }

        allOfferProducts.forEach((op) => {
          const cartProduct: CartProduct = {
            id: op.id,
            title: op.title,
            price: op.price,
            images: op.images,
            category: (op.category as any) || "regalos",
            stock: op.stock || 0,
            slug: op.slug || "",
            units: ["u"],
            selectedUnit: "u",
            quantity: 1,
            offerId: offer.id, // Marcamos que vienen de esta oferta
            costPrice: 0,
            description: "",
            tags: [],
            user: {} as any,
            isOnOffer: true,
            discountPercentage: offer.discountPercentage || 0,
          };

          const existingIndex = updatedCart.findIndex(
            (item) => item.id === cartProduct.id && 
                     item.selectedUnit === cartProduct.selectedUnit &&
                     item.offerId === offer.id,
          );

          if (existingIndex === -1) {
            updatedCart.push(cartProduct);
          } else {
            updatedCart[existingIndex].quantity += 1;
          }
        });

        set({ cart: updatedCart, isCartOpen: true }); // Open cart on add
      },

      updateProductQuantity: (product: CartProduct, quantity: number) => {
        const { cart } = get();
        const updatedCart = cart.map((item) => {
          if (item.id === product.id && 
              item.selectedUnit === product.selectedUnit &&
              item.offerId === product.offerId) {
            return { ...item, quantity };
          }
          return item;
        });
        set({ cart: updatedCart });
      },

      removeProduct: (product: CartProduct) => {
        const { cart } = get();
        set({
          cart: cart.filter(
            (item) => item.id !== product.id || 
                     item.selectedUnit !== product.selectedUnit ||
                     item.offerId !== product.offerId,
          ),
        });
      },

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "el-negocio-de-mama-cart",
      // No persistir el estado de apertura del carrito
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
);
