// import type { Product } from "@/hooks/useProducts";
// import {
//   createContext,
//   useEffect,
//   useState,
//   type Dispatch,
//   type ReactNode,
//   type SetStateAction,
// } from "react";

// type CartContextValue = {
//   cart: {}[];
//   setCart: Dispatch<SetStateAction<{}[]>>;
//   wishlist: {}[];
//   setWishlist: Dispatch<SetStateAction<{}[]>>;
//   addToCart: (product: Product) => void;
// };

// export const CartContext = createContext<CartContextValue | null>(null);

// export default function ContextProvider({ children }: { children: ReactNode }) {
//   const [cart, setCart] = useState<Product[]>(() => {
//     const savedCart = localStorage.getItem("cart");
//     return savedCart ? JSON.parse(savedCart) : [];
//   });

//   const [wishlist, setWishlist] = useState<Product[]>(() => {
//     const savedWishlist = localStorage.getItem("wishlist");
//     return savedWishlist ? JSON.parse(savedWishlist) : [];
//   });

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   useEffect(() => {
//     localStorage.setItem("wishlist", JSON.stringify(wishlist));
//   }, [wishlist]);

//   const addToCart = (product: Product) => {
//     setCart((prevCart) => {
//       const existingIndex = prevCart.findIndex(
//         (item) => item.id === product.id,
//       );

//       if (existingIndex > -1) {
//         const updatedCart = [...prevCart];
//         const currentQty = updatedCart[existingIndex].quantity || 1;
//         updatedCart[existingIndex] = {
//           ...updatedCart[existingIndex],
//           quantity: currentQty + 1,
//         };
//         return updatedCart;
//       }

//       return [...prevCart, { ...product, quantity: product.quantity || 1 }];
//     });
//   };

//   return (
//     <CartContext.Provider
//       value={{ cart, setCart, wishlist, setWishlist, addToCart }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }
import type { Product } from "@/hooks/useProducts";
import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { supabase } from "@/services/supabase";

type CartContextValue = {
  cart: CartProduct[];
  setCart: Dispatch<SetStateAction<CartProduct[]>>;
  wishlist: Product[];
  setWishlist: Dispatch<SetStateAction<Product[]>>;
  addToCart: (product: Product) => void;
  user: any;
};

type CartProduct = Product & { quantity: number };

export const CartContext = createContext<CartContextValue | null>(null);

export default function ContextProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartProduct[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        fetchUserData(currentUser.id);
      } else {
        setCart([]);
        setWishlist([]);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (!currentUser) {
        setCart([]);
        setWishlist([]);
        localStorage.removeItem("cart");
        localStorage.removeItem("wishlist");
      } else {
        fetchUserData(currentUser.id);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserData = async (userId: string) => {
    const savedCart = localStorage.getItem(`cart_${userId}`);
    const savedWishlist = localStorage.getItem(`wishlist_${userId}`);

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  };

  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  const addToCart = (product: Product) => {
    if (!user) {
      window.location.href = "/account";
      return;
    }

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id,
      );

      if (existingIndex > -1) {
        const updatedCart = [...prevCart];
        const currentQty = updatedCart[existingIndex].quantity || 1;
        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity: currentQty + 1,
        };
        return updatedCart;
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <CartContext.Provider
      value={{ cart, setCart, wishlist, setWishlist, addToCart, user }}
    >
      {children}
    </CartContext.Provider>
  );
}
