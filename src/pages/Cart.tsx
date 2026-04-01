import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store';

export default function Cart() {
  const { items, removeItem, updateQuantity, total } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="pt-48 pb-32 px-6 text-center max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-surface-container-highest rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="w-10 h-10 text-outline" />
        </div>
        <h1 className="text-5xl font-headline font-black uppercase tracking-tighter mb-6">YOUR BAG IS EMPTY</h1>
        <p className="text-neutral-400 font-body text-lg mb-12">Looks like you haven't added any tactical gear to your collection yet.</p>
        <Link to="/catalog" className="inline-block bg-primary text-on-primary font-headline font-black px-12 py-6 uppercase tracking-[0.2em] hover:brightness-110 transition-all active:scale-95">
          START SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-32 px-6 lg:px-12 max-w-[1600px] mx-auto">
      <h1 className="text-7xl font-headline font-black uppercase tracking-tighter mb-16">SHOPPING_BAG</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Items List */}
        <div className="lg:col-span-8 space-y-8">
          {items.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex flex-col md:flex-row gap-8 p-8 bg-surface-container-low border border-outline-variant/20 group">
              <div className="w-full md:w-48 aspect-square bg-surface-container-high overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-primary font-headline text-[10px] tracking-widest uppercase mb-1 block">{item.collection}</span>
                    <h3 className="text-2xl font-headline font-bold uppercase tracking-tight">{item.name}</h3>
                    <p className="text-outline font-headline text-xs uppercase tracking-widest mt-2">SIZE: {item.selectedSize}</p>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id, item.selectedSize)}
                    className="p-2 text-outline hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex justify-between items-end mt-8">
                  <div className="flex items-center border border-outline-variant">
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                      className="p-3 text-white hover:bg-surface-container-highest transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-headline font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                      className="p-3 text-white hover:bg-surface-container-highest transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-2xl font-headline font-bold text-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-surface-container-high p-10 space-y-8 sticky top-32">
            <h2 className="text-3xl font-headline font-black uppercase tracking-tighter">ORDER_SUMMARY</h2>
            
            <div className="space-y-4 font-headline text-sm uppercase tracking-widest">
              <div className="flex justify-between text-neutral-400">
                <span>SUBTOTAL</span>
                <span>${total().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>SHIPPING</span>
                <span className="text-primary">FREE</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>TAXES</span>
                <span>$0.00</span>
              </div>
              <div className="pt-4 border-t border-outline-variant flex justify-between text-2xl font-black text-white">
                <span>TOTAL</span>
                <span className="text-primary">${total().toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full py-6 bg-primary text-on-primary font-headline font-black text-xl uppercase tracking-[0.2em] hover:brightness-110 transition-all active:scale-95 flex items-center justify-center gap-4">
              CHECKOUT
              <ArrowRight className="w-6 h-6" />
            </button>

            <div className="space-y-4 pt-4">
              <p className="text-[10px] font-headline text-outline text-center uppercase tracking-widest leading-relaxed">
                BY CLICKING CHECKOUT, YOU AGREE TO OUR TERMS OF SERVICE AND PRIVACY POLICY.
              </p>
              <div className="flex justify-center gap-4 opacity-30 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
