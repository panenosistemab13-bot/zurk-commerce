import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

export default function Navbar({ cartCount, onCartOpen }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zurk-purple-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zurk-purple flex items-center justify-center border border-zurk-gold/30 shadow-lg shadow-zurk-purple/50">
              <span className="text-zurk-gold font-serif font-bold text-xl">Z</span>
            </div>
            <span className="text-2xl font-serif font-bold gold-gradient hidden sm:block">
              Zurk Commerce
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-white/70 hover:text-zurk-gold transition-colors">Marketplace</a>
            <a href="#" className="text-sm font-medium text-white/70 hover:text-zurk-gold transition-colors">Categorias</a>
            <a href="#" className="text-sm font-medium text-white/70 hover:text-zurk-gold transition-colors">Venda seu App</a>
            <a href="#" className="text-sm font-medium text-white/70 hover:text-zurk-gold transition-colors">Suporte</a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-white/70 hover:text-zurk-gold transition-colors">
              <Search size={20} />
            </button>
            <button 
              onClick={onCartOpen}
              className="p-2 text-white/70 hover:text-zurk-gold transition-colors relative"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-zurk-gold text-zurk-purple-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="md:hidden p-2 text-white/70 hover:text-zurk-gold transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zurk-purple-dark border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <a href="#" className="block text-lg font-medium text-white/70 hover:text-zurk-gold">Marketplace</a>
              <a href="#" className="block text-lg font-medium text-white/70 hover:text-zurk-gold">Categorias</a>
              <a href="#" className="block text-lg font-medium text-white/70 hover:text-zurk-gold">Venda seu App</a>
              <a href="#" className="block text-lg font-medium text-white/70 hover:text-zurk-gold">Suporte</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
