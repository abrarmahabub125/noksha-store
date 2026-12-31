import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { loadShopping, saveShopping } from "@/lib/shopping.functions";

import {
  addCartItem,
  cartItemKey,
  calculateSubtotal,
  type CartItem,
} from "@/lib/cart";

type StoreContextValue = {
  storeReady: boolean;
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  cartOpen: boolean;
  searchOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (item: CartItem, openCart?: boolean) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({
  children,
  session,
}: {
  children: ReactNode;
  session?: { user: { id: string } } | null;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const owner = session?.user.id ?? "guest";
  const loadedOwner = useRef<string | null>(null);
  const load = useServerFn(loadShopping);
  const save = useServerFn(saveShopping);
  const saving = useMutation({ mutationFn: save });
  const saveRef = useRef(saving.mutateAsync);
  saveRef.current = saving.mutateAsync;
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const previous = useRef("");

  useEffect(() => {
    let active = true;
    setHydrated(false);
    setCart([]);
    setWishlist([]);
    void load()
      .then((saved) => {
        if (!active) return;
        setCart(saved.cart);
        setWishlist(saved.wishlist);
        previous.current = JSON.stringify(saved);
        loadedOwner.current = owner;
        setHydrated(true);
      })
      .catch((error: unknown) => {
        if (active)
          toast.error(
            error instanceof Error
              ? error.message
              : "Your bag could not be loaded.",
          );
      });
    return () => {
      active = false;
    };
  }, [owner, load]);

  useEffect(() => {
    if (!hydrated || loadedOwner.current !== owner) return;
    const current = JSON.stringify({ cart, wishlist });
    if (current === previous.current) return;
    previous.current = current;
    queue.current = queue.current
      .catch(() => {})
      .then(() => saveRef.current({ data: { cart, wishlist } }))
      .catch((error: unknown) => {
        toast.error(
          error instanceof Error
            ? error.message
            : "Your bag could not be saved.",
        );
      });
  }, [cart, wishlist, hydrated, owner]);

  const value = useMemo<StoreContextValue>(
    () => ({
      storeReady: hydrated && loadedOwner.current === owner,
      cart,
      wishlist,
      cartCount: cart.reduce((total, item) => total + item.quantity, 0),
      subtotal: calculateSubtotal(cart),
      cartOpen,
      searchOpen,
      setCartOpen,
      setSearchOpen,
      addToCart: (item, openCart = true) => {
        if (!hydrated) {
          toast.info("Your bag is loading. Please try again in a moment.");
          return;
        }
        setCart((current) => addCartItem(current, item));
        if (openCart) setCartOpen(true);
        toast.success("Added to your bag", {
          description: `${item.color} / ${item.size}`,
        });
      },
      updateQuantity: (key, quantity) => {
        if (quantity < 1) {
          setCart((current) =>
            current.filter((item) => cartItemKey(item) !== key),
          );
          return;
        }
        setCart((current) =>
          current.map((item) =>
            cartItemKey(item) === key
              ? { ...item, quantity: Math.min(10, quantity) }
              : item,
          ),
        );
      },
      removeFromCart: (key) => {
        setCart((current) =>
          current.filter((item) => cartItemKey(item) !== key),
        );
      },
      clearCart: () => setCart([]),
      toggleWishlist: (productId) => {
        if (!hydrated) {
          toast.info(
            "Your saved items are loading. Please try again in a moment.",
          );
          return;
        }
        const saved = wishlist.includes(productId);
        toast.success(saved ? "Removed from saved items" : "Saved for later");
        setWishlist((current) =>
          saved
            ? current.filter((id) => id !== productId)
            : [...current, productId],
        );
      },
    }),
    [cart, wishlist, cartOpen, searchOpen, hydrated, owner],
  );

  return (
    <StoreContext.Provider value={value}>
      <div data-testid={value.storeReady ? "store-ready" : "store-loading"}>
        {children}
      </div>
    </StoreContext.Provider>
  );
}

// This context hook intentionally shares its provider's module; no runtime change is needed.
// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
