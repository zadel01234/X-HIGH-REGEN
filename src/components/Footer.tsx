import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface w-full border-t border-neutral-800/20">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 px-8 py-16 max-w-full mx-auto font-mono text-xs tracking-widest">
        <div className="space-y-6">
          <div className="text-xl font-bold text-primary font-headline italic tracking-tighter">ASPHALT</div>
          <div className="text-neutral-500 max-w-xs leading-relaxed uppercase">
            ARCHITECTING THE URBAN FUTURE THROUGH RAW FABRIC AND TECTONIC DESIGN.
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-x-16 gap-y-4">
          <a className="text-neutral-500 hover:text-primary hover:underline underline-offset-4 transition-all duration-300" href="#">INSTAGRAM</a>
          <a className="text-neutral-500 hover:text-primary hover:underline underline-offset-4 transition-all duration-300" href="#">WHATSAPP</a>
          <a className="text-neutral-500 hover:text-primary hover:underline underline-offset-4 transition-all duration-300" href="#">CONTACT</a>
          <a className="text-neutral-500 hover:text-primary hover:underline underline-offset-4 transition-all duration-300" href="#">TERMS</a>
        </div>
        
        <div className="text-neutral-500 mt-auto">
          ©2024 ASPHALT ARCHITECT. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
