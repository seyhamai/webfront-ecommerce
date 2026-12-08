"use client";

import { FiHeart, FiShoppingBag } from "react-icons/fi";

import SideDrawer from "@/components/ui/SideDrawer";
import Tabs from "@/components/ui/Tabs";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

import CartTab from "./CartTab";
import WishlistTab from "./WishlistTab";

export default function CartDrawer() {
  const {
    cartCount,
    cartOpen,
    activeDrawerTab,
    closeCart,
    setActiveDrawerTab,
  } = useCart();

  const { wishlistCount } = useWishlist();

  return (
    <SideDrawer
      open={cartOpen}
      onClose={closeCart}
      side="right"
      title="Your Bag"
      width="w-[95%] max-w-[650px]"
    >
      <div className="flex h-full flex-col bg-white">
        <Tabs
          activeTab={activeDrawerTab === "cart" ? "Cart" : "Wishlist"}
          onTabChange={(tab) =>
            setActiveDrawerTab(tab === "Cart" ? "cart" : "wishlist")
          }
          tabs={[
            {
              label: "Cart",
              icon: <FiShoppingBag />,
              count: cartCount,
              content: <CartTab />,
            },
            {
              label: "Wishlist",
              icon: <FiHeart />,
              count: wishlistCount,
              content: <WishlistTab />,
            },
          ]}
        />
      </div>
    </SideDrawer>
  );
}
