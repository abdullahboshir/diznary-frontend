"use client";
import { store } from "@/redux/store/store";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { Provider } from "react-redux";

const Providers = ({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) => {
  return (
    <Provider store={store}>
      <CartHydrator>
        <NextThemesProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          {...props}
        >
          {children}
        </NextThemesProvider>
      </CartHydrator>
    </Provider>
  );
};

// Helper component to handle hydration
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCart } from "@/redux/store/cartSlice";

const CartHydrator = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    try {
      const stored = localStorage.getItem('cart');
      const parsed = stored ? JSON.parse(stored) : [];
      if (Array.isArray(parsed)) {
        dispatch(setCart(parsed));
      }
    } catch (e) {
      console.error("Failed to load cart", e);
    }
  }, [dispatch]);

  return <>{children}</>;
};

export default Providers;
