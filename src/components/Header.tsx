import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { useCartStore } from '../store';
import { cn } from '../lib/utils';

export default function Header() {
  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const location = useLocation();

  const navLinks = [
    { name: 'DROPS', path: '/' },
    { name: 'CATALOG', path: '/catalog' },
    { name: 'STREETS', path: '#' },
    { name: 'ARCHIVE', path: '#' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-neutral-950/70 backdrop-blur-xl shadow-[0px_20px_40px_rgba(0,0,0,0.6)]">
      <div className="flex justify-between items-center px-6 py-4 max-w-full mx-auto">
        <Link to="/" className="text-3xl font-black italic tracking-tighter text-primary font-headline uppercase">
          ASPHALT
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 font-headline uppercase tracking-tighter text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "transition-colors duration-100 relative",
                location.pathname === link.path 
                  ? "text-primary after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-1 after:h-1 after:bg-primary"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center bg-surface-container-high px-4 py-2">
            <Search className="text-outline w-4 h-4" />
            <input
              className="bg-transparent border-none focus:ring-0 text-xs font-headline tracking-widest uppercase w-48 placeholder:text-outline outline-none ml-2"
              placeholder="SEARCH CATALOG"
              type="text"
            />
          </div>
          
          <Link to="/cart" className="text-primary hover:bg-surface-container-highest p-2 transition-all duration-300 active:scale-95 relative">
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          <button className="md:hidden text-primary">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
