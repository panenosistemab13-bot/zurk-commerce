import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-zurk-purple/30 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-zurk-gold/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zurk-gold-light text-xs font-semibold tracking-wider uppercase mb-8"
        >
          <Sparkles size={14} />
          <span>O Futuro dos Aplicativos está Aqui</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-8"
        >
          Descubra Apps <br />
          <span className="gold-gradient">Extraordinários</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-12"
        >
          Zurk Commerce é o marketplace premium para os aplicativos mais inovadores e poderosos do mundo. Eleve sua experiência digital hoje.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-zurk-gold hover:bg-zurk-gold-light text-zurk-purple-dark font-bold rounded-xl transition-all flex items-center justify-center gap-2 group shadow-lg shadow-zurk-gold/20">
            Explorar Marketplace
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 transition-all">
            Venda seu Aplicativo
          </button>
        </motion.div>

        {/* Logo Coin Decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5, type: 'spring' }}
          className="mt-20 relative inline-block"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-zurk-purple border-8 border-zurk-gold shadow-[0_0_80px_rgba(45,10,78,0.8)] flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-white/20 pointer-events-none" />
            <span className="text-zurk-gold font-serif font-bold text-9xl md:text-[10rem] drop-shadow-2xl select-none">Z</span>
            
            {/* Inner Ring */}
            <div className="absolute inset-4 border-2 border-zurk-gold/20 rounded-full pointer-events-none" />
            
            {/* Shine Effect */}
            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000 ease-in-out" />
          </div>
          
          {/* Floating Elements */}
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-zurk-gold rounded-full blur-2xl opacity-50 animate-pulse" />
          <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-zurk-purple rounded-full blur-2xl opacity-50 animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
