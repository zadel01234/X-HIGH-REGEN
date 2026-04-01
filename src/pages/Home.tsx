import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, LayoutGrid, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

export default function Home() {
  const trendingProducts = PRODUCTS.slice(5, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover opacity-60 grayscale brightness-75"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxnN8ChnOtp7G9rd2UutWSeJU38zkGuNcEbbKA_04XBTpBQ5NEdtHtx_jCDP_8wGiblvbw0LlXp8LexfV-njTCWhtIFrbhJKqaTm92_s2FEPa_zx63OMFxWwWYZBQ-_zICFevduQQ8Xlwcd05BUFV_WKaWLvavPX-Vp8PY0Pxyi589u2SzdgKNeVwYtjt8Zsd7ag2PkxzlVf570wnCKuyKif7Shh5nhaWiOEZ7ES27i2ilFxuSqW4PglR6q3yIppvpq_fea8B0-h4"
            alt="Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 pb-24 max-w-[1440px] mx-auto">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-headline text-[12vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter uppercase text-white mb-8"
          >
            THE NEW <br />
            <span className="text-primary italic">BRUTALISM</span>
          </motion.h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.p 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-md text-neutral-300 font-medium text-lg leading-relaxed border-l-4 border-primary pl-6"
            >
              Architecting the future of street culture through raw materials and unapologetic geometry. Collection 04 is now active.
            </motion.p>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link to="/catalog" className="group relative px-12 py-6 bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold uppercase tracking-widest text-xl overflow-hidden inline-block">
                <span className="relative z-10">SHOP THE DROP</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gender Collections */}
      <section className="py-24 px-6 md:px-12 bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-[1440px] mx-auto">
          <div className="md:col-span-7 relative group overflow-hidden aspect-[4/5] md:aspect-auto md:h-[800px] bg-surface-container-low">
            <img
              className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1-lpQmVM5tVOuvW0WoiYMNf_tQnA6hnbHgbgEGPSZPXKHDPvhyjW6wC6G7etNKH-bYP4oLVEf-aK-b3l9IjNn3nck7ZkqsvcuwlxkrNKSeS9Y-B6M0Qelprc5XieTUInEZp4sI_CHZbbgwHYk1N-IgI5v-f4xAitXVZVPEbLcEGgAsBG2MvdEVp_UTSXUWRqxHz7Za6dD4o2qkFWe84t6ePUsC5KOXp50riLAjjLql0AsjcUwTWqh6ubEbEdG3ngFOY8ygy1LJdc"
              alt="Men"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-12 left-12">
              <h2 className="font-headline text-7xl font-black text-white uppercase mb-4">FOR HIM</h2>
              <Link to="/catalog" className="inline-flex items-center gap-2 text-primary font-headline font-bold uppercase tracking-widest hover:gap-4 transition-all">
                EXPLORE CATALOG <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="relative group overflow-hidden flex-1 bg-surface-container-low">
              <img
                className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5vqd5yuAUNiqZG06JR0VbFR2l378UljR3WVJ9HadiAxC4U1HgcKhD_86hKNgJFurEq1qdlJHbkueEUaw7v9sto3weB6rJ-R_syXD8DI_1PkBqiVxlN2pltIcXMGSFtdopUBux1wSQ8-mFPAqPloI4Bny1llo-kxD29MV9PfqQwrb8IiXEHta1UwVfSHnMgOs17z5XzKLrJI2X2Me3IK0Z13RKR9tAWiUcOlC2VeRxcZTg6Gq7oDgcR3aeOkcVkdsYaFYYYDt5dic"
                alt="Women"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <h2 className="font-headline text-5xl font-black text-white uppercase mb-2">FOR HER</h2>
                <Link to="/catalog" className="inline-flex items-center gap-2 text-primary font-headline font-bold uppercase tracking-widest">SHOP NOW</Link>
              </div>
            </div>
            <div className="bg-primary p-12 flex flex-col justify-between h-72">
              <LayoutGrid className="text-on-primary w-16 h-16" />
              <div>
                <h3 className="font-headline text-3xl font-black text-on-primary uppercase leading-none">OBJECTS &<br />ACCESSORIES</h3>
                <p className="text-on-primary/80 mt-2 font-medium">Finishing pieces for the architect.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="px-6 md:px-12 max-w-[1440px] mx-auto mb-16 flex justify-between items-end">
          <div>
            <span className="text-primary font-headline text-sm tracking-[0.3em] uppercase block mb-4">// LIVE_FEED</span>
            <h2 className="font-headline text-6xl md:text-8xl font-black text-white leading-none uppercase tracking-tighter">TRENDING_NOW</h2>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="w-16 h-16 flex items-center justify-center border-2 border-outline-variant text-white hover:border-primary hover:text-primary transition-all active:scale-95">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button className="w-16 h-16 flex items-center justify-center bg-primary text-on-primary active:scale-95">
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar px-6 md:px-12 pb-8">
          {trendingProducts.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="min-w-[320px] md:min-w-[450px] group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-high mb-6">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                />
                {product.isSoldOut && (
                  <div className="absolute top-4 right-4 bg-primary text-on-primary px-3 py-1 font-headline text-xs font-bold uppercase">SOLD OUT</div>
                )}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-headline text-2xl font-bold text-white uppercase tracking-tighter">{product.name}</h4>
                  <p className="text-outline font-headline text-sm mt-1">{product.collection}</p>
                </div>
                <span className="font-headline text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="absolute -top-12 -left-12 font-headline text-[200px] font-black text-white/5 pointer-events-none select-none">RAW</div>
            <img
              className="relative z-10 w-full grayscale border-l-[20px] border-primary"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgRVUjIOATCpJUrOPhyo39OE8PuUN2rDWGT0KAppXsIXF430DZbe1tjD_tMiaX23lSzjTq4yrbc5FrSrWwl8WBCQWFpA5fU2SWHou4yBihVJ3OsogKdTodDP3PqdWzzEWewACid4r2qTA2quaRfIk-6JId_PytSK4Mb6YnsSuo6nkvcCkhqgVoJFCieQNZcxWiSQi3RBlfAXBt0dOdwadtzHuUa6v1eRc8eQ4hSmfJshmVmGaATzRqJbIrKUUHo0nNAC7bWY-cFIQ"
              alt="Architecture"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="font-headline text-6xl font-black text-white uppercase leading-none mb-8 tracking-tighter">WE BUILD FOR THE CONCRETE JUNGLE</h2>
            <div className="space-y-6 text-neutral-400 text-xl leading-relaxed">
              <p>ASPHALT was born from the intersection of brutalist architecture and street subculture. We don't make clothes; we engineer garments that act as armor for the urban dweller.</p>
              <p>Every seam, every stitch, and every fabric choice is calculated to withstand the velocity of modern life while maintaining a razor-sharp aesthetic.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-12">
              <div>
                <span className="block font-headline text-4xl font-bold text-primary">0%</span>
                <span className="font-headline text-xs tracking-widest text-outline uppercase">COMPROMISE</span>
              </div>
              <div>
                <span className="block font-headline text-4xl font-bold text-primary">100%</span>
                <span className="font-headline text-xs tracking-widest text-outline uppercase">RAW_POWER</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-surface-container-highest py-16 px-6">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-headline font-bold text-primary italic">ASPHALT ARCHITECT</h3>
            <p className="text-neutral-400 max-w-sm">Defining the silhouette of the street. Precision-engineered apparel for the high-velocity individual.</p>
          </div>
          <button className="flex items-center gap-3 bg-[#25D366] text-black font-headline font-bold px-8 py-4 transition-all duration-300 hover:scale-105 active:scale-95">
            <MessageSquare className="w-6 h-6 fill-black" />
            WHATSAPP INQUIRY
          </button>
        </div>
      </section>
    </div>
  );
}
