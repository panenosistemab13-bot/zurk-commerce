import { Bell, Search, User, ChevronDown } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="h-20 bg-zurk-purple-dark/80 backdrop-blur-md border-b border-white/5 fixed top-0 right-0 left-64 z-30 px-10 flex items-center justify-between">
      {/* Search */}
      <div className="relative w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
        <input 
          type="text" 
          placeholder="Pesquisar..." 
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:border-zurk-gold/40 transition-colors"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-white/40 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-zurk-gold rounded-full border-2 border-zurk-purple-dark" />
        </button>

        <div className="h-8 w-px bg-white/10 mx-2" />

        <button className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-zurk-purple border border-white/10 flex items-center justify-center overflow-hidden">
            <User size={20} className="text-white/60" />
          </div>
          <div className="text-left hidden lg:block">
            <p className="text-sm font-semibold group-hover:text-zurk-gold transition-colors">Jefferson Dizzy</p>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Administrador</p>
          </div>
          <ChevronDown size={16} className="text-white/20 group-hover:text-white transition-colors" />
        </button>
      </div>
    </header>
  );
}
