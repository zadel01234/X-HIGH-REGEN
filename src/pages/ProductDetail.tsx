import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { ShoppingCart, Heart, Share2, ArrowLeft, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCartStore } from '../store';
import { cn } from '../lib/utils';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const addItem = useCartStore((state) => state.addItem);
  
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [mainImage, setMainImage] = useState(product?.image || '');

  if (!product) {
    return (
      <div className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-4xl font-headline font-black uppercase">PRODUCT NOT FOUND</h1>
        <Link to="/catalog" className="mt-8 inline-block text-primary font-headline font-bold uppercase tracking-widest underline underline-offset-8">BACK TO CATALOG</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, selectedSize);
    // Could add a toast here
  };

  return (
    <div className="pt-24 pb-32">
      <div className="px-6 lg:px-12 max-w-[1600px] mx-auto">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-4 mb-12 text-[10px] font-headline font-bold tracking-widest text-outline uppercase">
          <Link to="/" className="hover:text-primary transition-colors">HOME</Link>
          <ArrowRight className="w-3 h-3" />
          <Link to="/catalog" className="hover:text-primary transition-colors">CATALOG</Link>
          <ArrowRight className="w-3 h-3" />
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-square bg-surface-container-low overflow-hidden">
              <img
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                src={mainImage}
                alt={product.name}
                referrerPolicy="no-referrer"
              />
              {product.isLimited && (
                <div className="absolute top-8 left-8 bg-primary text-on-primary px-4 py-2 font-headline text-xs font-black tracking-[0.2em] uppercase">LIMITED_EDITION</div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[product.image, ...product.gallery].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={cn(
                    "aspect-square bg-surface-container-high overflow-hidden border-2 transition-all",
                    mainImage === img ? "border-primary" : "border-transparent opacity-50 hover:opacity-100"
                  )}
                >
                  <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-primary font-headline text-sm tracking-[0.3em] uppercase">{product.collection}</span>
                <div className="flex gap-4">
                  <button className="text-outline hover:text-primary transition-colors"><Heart className="w-6 h-6" /></button>
                  <button className="text-outline hover:text-primary transition-colors"><Share2 className="w-6 h-6" /></button>
                </div>
              </div>
              <h1 className="text-6xl font-headline font-black uppercase leading-[0.9] tracking-tighter mb-6">{product.name}</h1>
              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-4xl font-headline font-bold text-primary">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-2xl font-headline font-bold text-outline line-through">${product.originalPrice.toFixed(2)}</span>
                )}
              </div>
              <p className="text-neutral-400 font-body leading-relaxed text-lg max-w-md">
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline font-bold text-xs tracking-[0.2em] uppercase text-outline">SELECT SIZE</h3>
                <button className="text-[10px] font-headline font-bold text-primary underline underline-offset-4 uppercase tracking-widest">SIZE GUIDE</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "h-14 flex items-center justify-center border font-headline font-bold transition-all",
                      selectedSize === size
                        ? "border-primary bg-primary text-on-primary"
                        : "border-outline-variant text-neutral-400 hover:border-primary hover:text-primary"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={product.isSoldOut}
                className={cn(
                  "w-full py-6 font-headline font-black text-xl uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center justify-center gap-4",
                  product.isSoldOut
                    ? "bg-surface-container-highest text-outline cursor-not-allowed"
                    : "bg-primary text-on-primary hover:brightness-110"
                )}
              >
                {product.isSoldOut ? 'SOLD OUT' : (
                  <>
                    <ShoppingCart className="w-6 h-6" />
                    ADD TO BAG
                  </>
                )}
              </button>
              <button className="w-full py-6 border-2 border-outline-variant text-white font-headline font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
                BUY IT NOW
              </button>
            </div>

            {/* Product Details Accordion */}
            <div className="border-t border-outline-variant pt-8 space-y-6">
              <div className="space-y-2">
                <h4 className="font-headline font-bold text-xs tracking-widest uppercase text-outline">SPECIFICATIONS</h4>
                <ul className="space-y-2">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-mono text-neutral-300 uppercase">
                      <div className="w-1.5 h-1.5 bg-primary"></div>
                      {detail}
                    </li>
                  ))}
                  <li className="flex items-center gap-3 text-sm font-mono text-neutral-300 uppercase">
                    <div className="w-1.5 h-1.5 bg-primary"></div>
                    SKU: {product.sku}
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-outline-variant/30">
                <div className="flex flex-col items-center text-center gap-3">
                  <Truck className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-outline">GLOBAL SHIPPING</span>
                </div>
                <div className="flex flex-col items-center text-center gap-3">
                  <RotateCcw className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-outline">30-DAY RETURNS</span>
                </div>
                <div className="flex flex-col items-center text-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-outline">SECURE PAYMENT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Style it with */}
        <div className="mt-32">
          <h2 className="font-headline text-5xl font-black uppercase tracking-tighter mb-12">STYLE_IT_WITH</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group">
                <div className="aspect-[3/4] bg-surface-container-high overflow-hidden mb-4">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
                <h4 className="font-headline font-bold uppercase text-sm tracking-tight">{p.name}</h4>
                <span className="font-headline font-bold text-primary">${p.price.toFixed(2)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
