import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Twitter, Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AppCard from './components/AppCard';
import Cart from './components/Cart';
import { APPS } from './data';
import { AppProduct, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (app: AppProduct) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === app.id);
      if (existing) {
        return prev.map(item => 
          item.id === app.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...app, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col selection:bg-zurk-gold selection:text-zurk-purple-dark">
      <Navbar cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
      
      <main className="flex-grow">
        <Hero />

        {/* Featured Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                  Destaques da <span className="gold-gradient">Semana</span>
                </h2>
                <p className="text-white/60 text-lg">
                  Nossa curadoria exclusiva dos aplicativos mais promissores e bem avaliados pela comunidade Zurk.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold uppercase tracking-wider transition-all">
                  Ver Todos
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {APPS.map((app) => (
                <div key={app.id}>
                  <AppCard 
                    app={app} 
                    onAddToCart={addToCart} 
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter / CTA Section */}
        <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-zurk-purple/10 -z-10" />
          <div className="max-w-5xl mx-auto glass-card p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zurk-gold to-transparent" />
            
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">
              Pronto para o <span className="gold-gradient">Próximo Nível?</span>
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
              Junte-se a milhares de criadores e profissionais que já estão transformando sua produtividade com o Zurk Commerce.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail" 
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-zurk-gold focus:outline-none transition-colors"
              />
              <button className="w-full sm:w-auto px-8 py-4 bg-zurk-gold hover:bg-zurk-gold-light text-zurk-purple-dark font-bold rounded-xl transition-all shadow-lg shadow-zurk-gold/20">
                Inscrever-se
              </button>
            </div>
            
            <p className="text-[10px] text-white/30 mt-8 uppercase tracking-[0.3em]">
              Novidades exclusivas toda semana • Sem spam
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zurk-purple-dark border-t border-white/10 pt-20 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zurk-purple flex items-center justify-center border border-zurk-gold/30">
                  <span className="text-zurk-gold font-serif font-bold text-sm">Z</span>
                </div>
                <span className="text-xl font-serif font-bold gold-gradient">Zurk Commerce</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                O marketplace definitivo para aplicativos premium. Qualidade, inovação e exclusividade em um só lugar.
              </p>
              <a href="mailto:zurkcommerce@gmail.com" className="block text-zurk-gold-light text-sm hover:underline">
                zurkcommerce@gmail.com
              </a>
              <div className="flex items-center gap-4">
                <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-zurk-gold transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-zurk-gold transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-zurk-gold transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-zurk-gold transition-all">
                  <Github size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Marketplace</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Todos os Apps</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Mais Vendidos</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Novos Lançamentos</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Ofertas Especiais</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Empresa</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Privacidade</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Suporte</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Documentação</a></li>
                <li><a href="#" className="hover:text-zurk-gold transition-colors">Status do Sistema</a></li>
                <li><a href="mailto:zurkcommerce@gmail.com" className="hover:text-zurk-gold transition-colors flex items-center gap-2">
                  <Mail size={14} /> zurkcommerce@gmail.com
                </a></li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-white/20 uppercase tracking-[0.2em]">
            <p>© 2026 Zurk Commerce. Todos os direitos reservados.</p>
            <div className="flex items-center gap-8">
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Política de Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 left-8 p-4 bg-zurk-gold text-zurk-purple-dark rounded-full shadow-2xl z-40 hover:bg-zurk-gold-light transition-all"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
