import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Settings, 
  BarChart3, 
  HelpCircle, 
  LogOut,
  ChevronRight
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: ShoppingBag, label: 'Produtos' },
  { icon: Users, label: 'Clientes' },
  { icon: BarChart3, label: 'Relatórios' },
  { icon: Settings, label: 'Configurações' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-zurk-purple-dark/50 border-r border-white/5 h-screen flex flex-col fixed left-0 top-0 z-40">
      {/* Logo Area */}
      <div className="h-20 flex items-center px-8 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-zurk-purple border border-zurk-gold/40 flex items-center justify-center shadow-lg shadow-zurk-purple/50 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-white/20 pointer-events-none" />
            <span className="text-zurk-gold font-bold text-xl relative z-10">Z</span>
          </div>
          <span className="font-bold text-lg tracking-tight">Zurk</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow py-8">
        <ul className="space-y-2">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <button className={`w-full flex items-center justify-between px-8 py-3 transition-all group ${
                item.active ? 'sidebar-item-active' : 'text-white/40 hover:text-white/80 hover:bg-white/5'
              }`}>
                <div className="flex items-center gap-4">
                  <item.icon size={20} className={item.active ? 'text-zurk-gold' : 'text-white/40 group-hover:text-white/80'} />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                {item.active && <ChevronRight size={14} className="text-zurk-gold" />}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Nav */}
      <div className="p-8 border-t border-white/5 space-y-4">
        <button className="flex items-center gap-4 text-white/40 hover:text-white/80 transition-colors">
          <HelpCircle size={20} />
          <span className="text-sm font-medium">Ajuda</span>
        </button>
        <button className="flex items-center gap-4 text-red-400/60 hover:text-red-400 transition-colors">
          <LogOut size={20} />
          <span className="text-sm font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
}
