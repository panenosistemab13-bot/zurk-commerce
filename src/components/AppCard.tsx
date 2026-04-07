import { Star, ShoppingCart, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { AppProduct, formatCurrency } from '../types';

interface AppCardProps {
  app: AppProduct;
  onAddToCart: (app: AppProduct) => void;
}

export default function AppCard({ app, onAddToCart }: AppCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass-card group overflow-hidden flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={app.image} 
          alt={app.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zurk-purple-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zurk-purple/80 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-zurk-gold-light">
          {app.category}
        </div>

        {/* Quick Add Button */}
        <button 
          onClick={() => onAddToCart(app)}
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-zurk-gold text-zurk-purple-dark flex items-center justify-center shadow-lg transform translate-y-12 group-hover:translate-y-0 transition-transform duration-300 hover:bg-zurk-gold-light"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-serif font-bold text-white group-hover:text-zurk-gold transition-colors">
            {app.name}
          </h3>
          <div className="flex items-center gap-1 text-zurk-gold">
            <Star size={14} fill="currentColor" />
            <span className="text-xs font-bold">{app.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-white/60 mb-6 line-clamp-2 flex-grow">
          {app.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Preço</span>
            <span className="text-2xl font-serif font-bold text-zurk-gold-light">
              {formatCurrency(app.price)}
            </span>
          </div>
          <button 
            onClick={() => onAddToCart(app)}
            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2"
          >
            <ShoppingCart size={14} />
            Comprar
          </button>
        </div>
      </div>
    </motion.div>
  );
}
