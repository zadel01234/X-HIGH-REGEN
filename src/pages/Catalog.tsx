import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

export default function Catalog() {
  const [selectedGender, setSelectedGender] = useState('UNISEX');
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['S']);

  const categories = ['OUTERWEAR', 'HOODIES', 'T-SHIRTS', 'CARGO PANTS'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', '2XL'];

  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  return (
    <div className="pt-24 pb-20 px-6 lg:px-12 max-w-[1600px] mx-auto">
      {/* Hero Title Section */}
      <div className="mb-12 relative">
        <h1 className="text-[clamp(4rem,15vw,12rem)] font-headline font-black uppercase tracking-tighter leading-[0.8] text-surface-container-highest">
          CATALOG
        </h1>
        <div className="absolute bottom-0 left-0">
          <p className="text-primary font-headline text-2xl font-bold tracking-tighter uppercase mb-2">CURATED GRIT</p>
          <p className="text-neutral-400 max-w-md font-body text-sm leading-relaxed">
            High-performance streetwear engineered for the urban architect. Brutalist silhouettes meets tactical utility.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 mt-16">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-10">
          <div>
            <h3 className="font-headline font-bold text-xs tracking-[0.2em] uppercase mb-6 text-outline">GENDER</h3>
            <div className="space-y-4">
              {['MEN', 'WOMEN', 'UNISEX'].map((gender) => (
                <label key={gender} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedGender === gender}
                    onChange={() => setSelectedGender(gender)}
                    className="w-4 h-4 bg-surface-container border-outline-variant text-primary focus:ring-0 rounded-none"
                  />
                  <span className={cn(
                    "text-sm font-headline uppercase tracking-widest transition-colors",
                    selectedGender === gender ? "text-primary" : "text-neutral-400 group-hover:text-primary"
                  )}>
                    {gender}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-headline font-bold text-xs tracking-[0.2em] uppercase mb-6 text-outline">CATEGORY</h3>
            <div className="space-y-4">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 bg-surface-container border-outline-variant text-primary focus:ring-0 rounded-none"
                  />
                  <span className="text-sm font-headline uppercase tracking-widest text-neutral-400 group-hover:text-primary transition-colors">
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-headline font-bold text-xs tracking-[0.2em] uppercase mb-6 text-outline">SIZE</h3>
            <div className="grid grid-cols-4 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={cn(
                    "h-10 flex items-center justify-center border text-[10px] font-headline transition-all",
                    selectedSizes.includes(size)
                      ? "border-primary text-primary bg-primary/5"
                      : "border-outline-variant text-neutral-400 hover:border-primary hover:text-primary"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-8">
            <button className="w-full py-4 bg-primary text-on-primary font-headline font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
              APPLY FILTERS
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-16 gap-x-8">
            {/* Featured Product 1 */}
            <div className="group relative md:col-span-2 flex flex-col md:flex-row bg-surface-container-low">
              <div className="relative w-full md:w-2/3 overflow-hidden aspect-square md:aspect-auto h-[400px]">
                <img
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  src={PRODUCTS[0].image}
                  alt={PRODUCTS[0].name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 font-headline text-[10px] font-bold tracking-widest uppercase">LIMITED DROP</div>
              </div>
              <div className="p-8 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-primary font-headline text-[10px] tracking-widest uppercase mb-2 block">{PRODUCTS[0].collection}</span>
                  <h2 className="text-3xl font-headline font-bold uppercase leading-none mb-4 group-hover:text-primary transition-colors">{PRODUCTS[0].name}</h2>
                  <p className="text-neutral-400 text-sm font-body leading-relaxed mb-6">{PRODUCTS[0].description}</p>
                  <div className="text-2xl font-headline font-bold">${PRODUCTS[0].price.toFixed(2)}</div>
                </div>
                <Link to={`/product/${PRODUCTS[0].id}`} className="mt-8 flex items-center justify-between group/btn py-4 border-b-2 border-primary text-primary font-headline font-bold uppercase tracking-widest overflow-hidden">
                  <span className="relative z-10">QUICK ADD TO CART</span>
                  <ArrowRight className="w-5 h-5 translate-x-4 group-hover/btn:translate-x-0 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Regular Products */}
            {PRODUCTS.slice(1, 5).map((product) => (
              <div key={product.id} className="group flex flex-col">
                <Link to={`/product/${product.id}`} className="relative aspect-[3/4] bg-surface-container-high overflow-hidden mb-6">
                  <img
                    className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500 scale-110 group-hover:scale-100"
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                  />
                  <button className="absolute bottom-0 right-0 p-6 bg-surface text-on-surface opacity-0 group-hover:opacity-100 transition-opacity active:scale-95">
                    <ShoppingCart className="w-6 h-6" />
                  </button>
                </Link>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-headline font-bold uppercase text-lg tracking-tight">{product.name}</h3>
                    <span className="text-neutral-400 text-[10px] font-headline uppercase tracking-widest">{product.variant || product.collection}</span>
                  </div>
                  <span className="font-headline font-bold text-primary">${product.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-24 flex items-center justify-between border-t border-outline-variant pt-12">
            <span className="font-headline text-[10px] uppercase tracking-widest text-outline">SHOWING 1-5 OF 42 ITEMS</span>
            <div className="flex gap-4">
              <button className="w-12 h-12 flex items-center justify-center border border-outline-variant text-outline hover:border-primary hover:text-primary transition-all">
                <ArrowRight className="w-5 h-5 rotate-180" />
              </button>
              <button className="w-12 h-12 flex items-center justify-center border border-primary text-primary">1</button>
              <button className="w-12 h-12 flex items-center justify-center border border-outline-variant text-outline hover:border-primary hover:text-primary transition-all">2</button>
              <button className="w-12 h-12 flex items-center justify-center border border-outline-variant text-outline hover:border-primary hover:text-primary transition-all">3</button>
              <button className="w-12 h-12 flex items-center justify-center border border-outline-variant text-outline hover:border-primary hover:text-primary transition-all">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
