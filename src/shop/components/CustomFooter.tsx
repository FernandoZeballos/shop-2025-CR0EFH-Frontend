import { CustomLogo } from "@/components/custom/CustomLogo";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export const CustomFooter = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center gap-2">
              <div className="text-white scale-110 origin-left">
                <CustomLogo />
              </div>
            </div>
            <p className="text-slate-400 max-w-sm text-lg leading-relaxed font-medium">
              Tu destino exclusivo para moda, regalos personalizados y detalles que hacen la diferencia. Calidad y elegancia en cada prenda.
            </p>
            <div className="flex gap-4">
               <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all duration-500 group">
                  <Instagram className="w-5 h-5 text-slate-400 group-hover:text-white" />
               </a>
               <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all duration-500 group">
                  <Facebook className="w-5 h-5 text-slate-400 group-hover:text-white" />
               </a>
               <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all duration-500 group">
                  <Twitter className="w-5 h-5 text-slate-400 group-hover:text-white" />
               </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-8">Contacto</h4>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                  <Mail className="w-4 h-4 text-blue-500" />
                </div>
                <span className="text-slate-300 group-hover:text-white transition-colors text-sm font-bold">daki00two@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                  <Phone className="w-4 h-4 text-blue-500" />
                </div>
                <span className="text-slate-300 group-hover:text-white transition-colors text-sm font-bold">1135956230</span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                  <MapPin className="w-4 h-4 text-blue-500" />
                </div>
                <span className="text-slate-300 group-hover:text-white transition-colors text-sm font-bold">Buenos Aires, Argentina</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-8">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Recibí nuestras novedades y ofertas exclusivas antes que nadie.
            </p>
            <form className="space-y-3">
              <input
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-sm text-white placeholder-slate-500 transition-all"
                placeholder="Tu email principal"
                type="email"
              />
              <button
                className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                type="button"
              >
                Suscribirme ahora
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
            © {new Date().getFullYear()} MIRIAN BOUTIQUE · TODOS LOS DERECHOS RESERVADOS
          </p>
          <div className="flex gap-8">
            <a className="text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest" href="#">Privacidad</a>
            <a className="text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest" href="#">Términos</a>
            <a className="text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest" href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
