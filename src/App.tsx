import { useState } from 'react';
import { About } from './components/About';
import { BookingModal } from './components/BookingModal';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { Contacts } from './components/Contacts';
import { Features } from './components/Features';
import { FloatingCoffeeCup } from './components/FloatingCoffeeCup';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { PromoBanner } from './components/PromoBanner';
import type { DrinkItem } from './data/menu';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);

  const handleAddToCart = (item: DrinkItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.item.id === id ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0)
    );
  };

  const cartCount = cart.reduce((sum, e) => sum + e.quantity, 0);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0B0705] text-[#F5ECE2]">
      <FloatingCoffeeCup />
      <Header
        onOpenBooking={() => setBookingOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartCount}
      />

      <main>
        <Hero onOpenBooking={() => setBookingOpen(true)} />
        <Features />
        <About />
        <MenuSection onAddToCart={handleAddToCart} />
        <PromoBanner />
        <Contacts />
      </main>

      <Footer />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={cart}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
